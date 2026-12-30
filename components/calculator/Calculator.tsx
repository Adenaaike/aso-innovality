"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { animate, AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Check, Copy, Download, FileText, Minus, Plus } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SYMBOL, WORDS_TWO_LINES } from "@/components/Logo";
import type { CalcOption, CalcStep } from "@/lib/calculators";

type Billing = "one_off" | "monthly";
type Line = { label: string; amount: number | null; features?: string[] }; // in the chosen currency; null = "On request". Only the main package has features
const EASE = [0.22, 1, 0.36, 1] as const;

// Accent-aware class helpers (colour comes from the hub: blue / red / gold)
const A = {
  border: "border-[var(--accent)]",
  hoverBorder: "hover:border-[var(--accent)]",
  softBg: "bg-[var(--accent-soft)]",
  solid: "bg-[var(--accent)] text-[var(--accent-on)]",
  text: "text-[var(--accent-text)]",
  onDark: "text-[var(--accent-light)]", // accent text that stays readable on the navy panel
  pressed: "aria-pressed:bg-[var(--accent)] aria-pressed:text-[var(--accent-on)]",
};

function Rolling({ value, format }: { value: number; format: (n: number) => string }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const current = useRef(value);
  useEffect(() => {
    if (reduce) { current.current = value; setShown(value); return; }
    const c = animate(current.current, value, { duration: 0.6, ease: EASE, onUpdate: (v) => { current.current = v; setShown(v); } });
    return () => c.stop();
  }, [value, reduce]);
  return <>{format(Math.round(shown))}</>;
}

function OptionCard({ type, name, selected, onSelect, title, desc, price, features }: {
  type: "radio" | "checkbox"; name: string; selected: boolean; onSelect: () => void;
  title: string; desc?: string | null; price: string; features?: string[];
}) {
  return (
    <label className={`block cursor-pointer rounded-lg border p-5 transition ${selected ? `${A.border} ${A.softBg}` : `border-line ${A.hoverBorder}`}`}>
      <input type={type} name={name} className="sr-only" checked={selected} onChange={onSelect} />
      <span className="flex items-start gap-4">
        <span className={`mt-1 grid size-5 shrink-0 place-items-center border-2 ${type === "radio" ? "rounded-full" : "rounded-md"} ${selected ? A.border : "border-line"}`}>
          {selected && (type === "radio" ? <span className="size-2.5 rounded-full bg-[var(--accent)]" /> : <Check size={12} className={A.text} />)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-3">
            <span className="font-display font-semibold">{title}</span>
            <span className={`shrink-0 font-display text-sm font-bold ${A.text}`}>{price}</span>
          </span>
          {desc && <span className="mt-1 block text-sm text-muted">{desc}</span>}
          <AnimatePresence initial={false}>
            {selected && features && features.length > 0 && (
              <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
                <li aria-hidden className="mt-4 border-t border-dashed border-line pt-3" />
                {features.map((f) => (
                  <li key={f} className="flex gap-2.5 py-1 text-sm"><Check size={15} className={`mt-0.5 shrink-0 ${A.text}`} />{f}</li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </span>
      </span>
    </label>
  );
}

export function Calculator({ steps, ngnRate, whatsapp, related, calcName, contactService }: {
  steps: CalcStep[]; ngnRate: number; whatsapp: string; related: string[]; calcName: string; contactService: string;
}) {
  const hasMonthly = steps.some((s) => s.options.some((o) => o.billing === "monthly"));
  const hasOneOff = steps.some((s) => s.options.some((o) => o.billing === "one_off"));
  const [billing, setBilling] = useState<Billing>(hasOneOff ? "one_off" : "monthly");
  const [single, setSingle] = useState<Record<string, string>>({});
  const [multi, setMulti] = useState<Record<string, string[]>>({});
  const [qty, setQty] = useState<Record<string, number>>({});
  const [cur, setCur] = useState<"USD" | "NGN">("USD");
  const [copied, setCopied] = useState(false);
  // The ₦ button shows when any option has its own Naira price, or a rate is set in Settings
  const canNgn = ngnRate > 0 || steps.some((s) => s.options.some((o) => o.price_ngn !== null));
  const inNgn = cur === "NGN" && canNgn;
  const monthly = billing === "monthly";
  const per = monthly ? " / month" : "";

  const usd = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  const ngn = (n: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n);
  const fmt = (n: number) => (inNgn ? ngn(n) : usd(n));
  // One price for everyone: naira is the dollar price converted at the Settings rate
  const priceOf = (o: CalcOption): number | null => {
    if (o.price_usd === null) return null;
    if (!inNgn) return o.price_usd;
    if (o.price_ngn !== null) return o.price_ngn;
    return ngnRate > 0 ? Math.round(o.price_usd * ngnRate) : null;
  };
  const priceLabel = (o: CalcOption) => { const p = priceOf(o); return p === null ? "On request" : `${fmt(p)}${per}`; };

  const visible = useMemo(
    () => steps.map((s) => ({ ...s, options: s.options.filter((o) => o.billing === billing) })).filter((s) => s.options.length > 0),
    [steps, billing],
  );

  // Pick-one steps: "None" first if offered, otherwise the first option, so the total is never empty
  const chosenOf = (s: CalcStep, picks: Record<string, string>) => {
    const v = picks[s.id];
    if (v === "none" && s.none_label) return "none";
    if (v && s.options.some((o) => o.id === v)) return v;
    return s.none_label ? "none" : s.options[0].id;
  };

  const lines = useMemo<Line[]>(() => {
    const out: Line[] = [];
    for (const s of visible) {
      if (s.kind === "single") {
        const o = s.options.find((x) => x.id === chosenOf(s, single));
        // The choice in the first step is the main package, so keep its "what's included" list
        if (o) out.push({ label: o.name, amount: priceOf(o), ...(s === visible[0] ? { features: o.features } : {}) });
      } else if (s.kind === "multi") {
        for (const o of s.options) if ((multi[s.id] ?? []).includes(o.id)) out.push({ label: o.name, amount: priceOf(o) });
      } else {
        for (const o of s.options) {
          const q = qty[o.id] ?? 0;
          if (q > 0) { const p = priceOf(o); out.push({ label: `${o.name} × ${q}`, amount: p === null ? null : p * q }); }
        }
      }
    }
    return out;
  }, [visible, single, multi, qty, cur]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sticky mobile bar: only while the calculator is on screen and the estimate panel isn't
  const rootRef = useRef<HTMLDivElement>(null);
  const [inCalc, setInCalc] = useState(false);
  const [summaryVisible, setSummaryVisible] = useState(false);
  useEffect(() => {
    const root = rootRef.current;
    const panel = document.getElementById("estimate-summary");
    if (!root) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === root) setInCalc(e.isIntersecting);
        else setSummaryVisible(e.isIntersecting);
      }
    });
    io.observe(root);
    if (panel) io.observe(panel);
    return () => io.disconnect();
  }, []);

  if (!visible.length) {
    return (
      <p className="rounded-lg border border-dashed border-line p-10 text-center text-sm text-muted">
        This calculator is being set up. In the meantime, <Link href={`/contact?service=${contactService}`} className={`${A.text} underline`}>tell us about your project</Link>.
      </p>
    );
  }

  const total = lines.reduce((a, l) => a + (l.amount ?? 0), 0);
  const onRequest = lines.some((l) => l.amount === null);
  const ready = lines.length > 0;

  // The receipt: main package, extras, total and one note
  const pack = lines.find((l) => l.features);
  const extras = lines.filter((l) => l !== pack);
  const extrasTitle = pack ? "Extras you added" : "What you picked";
  const totalLabel = onRequest ? "Total so far" : "Total";
  const toolsNote = contactService === "ai-automation" ? "Not included: monthly fees for your tools and AI. You pay those directly." : "";

  const lineText = (l: Line) => (l.amount === null ? "On request" : `${fmt(l.amount)}${per}`);
  const summary = [
    ...(pack ? [`${pack.label}: ${lineText(pack)}`, ...(pack.features ?? []).map((f) => `✓ ${f}`), ""] : []),
    ...(extras.length ? [`${extrasTitle}:`, ...extras.map((l) => `• ${l.label}: ${lineText(l)}`), ""] : []),
    `${totalLabel}: ${fmt(total)}${per}`,
    ...(toolsNote ? ["", toolsNote] : []),
  ];
  const waHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent([`Hello ASO, I used your ${calcName}.`, "", ...summary, "", "Please send me a formal quote."].join("\n"))}`;
  const brief = [`From the ${calcName}:`, ...summary, "", "About my project: "].join("\n");
  const quoteHref = `/contact?service=${contactService}&brief=${encodeURIComponent(brief)}${!monthly && !inNgn && total > 0 ? `&budget=${Math.round(total)}` : ""}`;

  async function copy() {
    try { await navigator.clipboard.writeText(summary.join("\n")); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  }

  async function download() {
    await document.fonts.ready;
    const css = getComputedStyle(document.documentElement);
    const display = css.getPropertyValue("--font-space-grotesk").trim() || "sans-serif";
    const body = css.getPropertyValue("--font-inter").trim() || "sans-serif";

    // Use this hub's accent colours (blue / red / gold)
    const acc = getComputedStyle(rootRef.current ?? document.documentElement);
    const c1 = acc.getPropertyValue("--accent-1").trim() || "#1177FF";
    const c2 = acc.getPropertyValue("--accent-2").trim() || "#21A9FF";
    const c3 = acc.getPropertyValue("--accent-3").trim() || "#9BD9FE";

    const W = 1080, pad = 80, lh = 54;
    const features = pack?.features ?? [];
    const H = Math.max(1080, 290 + (pack ? 70 + features.length * 46 + 50 : 0) + (extras.length ? 50 + extras.length * lh + 20 : 0) + 420);
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const x = c.getContext("2d")!;
    const fit = (t: string, max: number) => {
      if (x.measureText(t).width <= max) return t;
      let s = t;
      while (s.length > 3 && x.measureText(`${s}…`).width > max) s = s.slice(0, -1);
      return `${s}…`;
    };
    const g = x.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, c1); g.addColorStop(0.5, c2); g.addColorStop(1, c3);

    // Background with a soft accent glow
    x.fillStyle = "#101B2B"; x.fillRect(0, 0, W, H);
    const glow = x.createRadialGradient(W - 120, 140, 0, W - 120, 140, 520);
    glow.addColorStop(0, `${c2}33`); glow.addColorStop(1, "transparent");
    x.fillStyle = glow; x.fillRect(0, 0, W, H);
    x.fillStyle = g; x.fillRect(0, 0, W, 12);

    // The real logo, small and white, at the top left
    const logoH = 60, k = logoH / 330; // the logo drawing is 330 units tall
    x.save();
    x.translate(pad, 66); x.scale(k, k);
    x.fillStyle = "#FFFFFF";
    x.fill(new Path2D(SYMBOL)); x.fill(new Path2D(WORDS_TWO_LINES));
    x.restore();

    x.fillStyle = c2; x.font = `600 22px ${body}`; x.fillText(`${calcName.toUpperCase()} · ${monthly ? "MONTHLY" : "PROJECT"} ESTIMATE`, pad, 180);
    x.fillStyle = "#A9BCD2"; x.font = `400 22px ${body}`;
    x.fillText(new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), pad, 218);

    let y = 310;
    const price = (l: Line) => (l.amount === null ? "On request" : `${fmt(l.amount)}${monthly ? "/mo" : ""}`);
    const rule = () => { x.fillStyle = "rgba(255,255,255,0.15)"; x.fillRect(pad, y, W - pad * 2, 2); };

    // Main package: name, price and what it includes
    if (pack) {
      x.fillStyle = "#FFFFFF"; x.font = `700 46px ${display}`; x.fillText(fit(pack.label, W - pad * 2 - 280), pad, y);
      x.textAlign = "right"; x.font = `600 32px ${body}`; x.fillText(price(pack), W - pad, y); x.textAlign = "left";
      y += 64;
      for (const f of features) {
        x.strokeStyle = c2; x.lineWidth = 3.5; x.lineCap = "round"; x.lineJoin = "round";
        x.beginPath(); x.moveTo(pad, y - 8); x.lineTo(pad + 8, y); x.lineTo(pad + 22, y - 17); x.stroke();
        x.fillStyle = "#C4E8FC"; x.font = `400 26px ${body}`; x.fillText(fit(f, W - pad * 2 - 44), pad + 40, y);
        y += 46;
      }
      rule(); y += 56;
    }

    // Extras, or everything picked when there is no main package
    if (extras.length) {
      x.fillStyle = "#A9BCD2"; x.font = `600 20px ${body}`; x.fillText(extrasTitle.toUpperCase(), pad, y);
      y += 50; x.font = `400 28px ${body}`;
      for (const l of extras) {
        x.fillStyle = "#C4E8FC"; x.fillText(fit(l.label, W - pad * 2 - 300), pad, y);
        x.textAlign = "right"; x.fillStyle = "#FFFFFF"; x.fillText(price(l), W - pad, y); x.textAlign = "left";
        y += lh;
      }
      y -= 14; rule(); y += 20;
    }

    // Total and the one note
    y += 90;
    x.fillStyle = "#A9BCD2"; x.font = `400 28px ${body}`; x.fillText(`${totalLabel}${monthly ? " per month" : ""}`, pad, y);
    x.textAlign = "right"; x.fillStyle = g; x.font = `700 84px ${display}`; x.fillText(fmt(total), W - pad, y); x.textAlign = "left";
    if (toolsNote) { y += 64; x.fillStyle = "#A9BCD2"; x.font = `400 22px ${body}`; x.fillText(toolsNote, pad, y); }

    x.fillStyle = g; x.fillRect(pad, H - 128, 64, 3);
    x.fillStyle = "#FFFFFF"; x.font = `600 24px ${body}`;
    x.fillText(`asoinnovality.com · WhatsApp +${whatsapp}`, pad, H - 90);

    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/png"));
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const kind = calcName.split(" ")[0].toLowerCase(); // design / website / automation
    Object.assign(document.createElement("a"), { href: url, download: `aso-innovality-${kind}-estimate.png` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const action = "inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition";
  const toggle = `rounded-full px-4 py-1.5 text-xs font-semibold transition ${A.pressed}`;

  return (
    <>
      {hasMonthly && hasOneOff && (
        <div role="group" aria-label="Billing" className="mb-8 inline-flex rounded-full border border-line p-1">
          <button onClick={() => setBilling("one_off")} aria-pressed={!monthly} className={toggle}>One-off project</button>
          <button onClick={() => setBilling("monthly")} aria-pressed={monthly} className={toggle}>Monthly retainer</button>
        </div>
      )}

      <div ref={rootRef} className="grid gap-10 lg:grid-cols-12">
        <AnimatePresence mode="wait">
          <motion.div key={billing} className="min-w-0 space-y-12 lg:col-span-8"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: EASE }}>
            {visible.map((s, idx) => (
              <section key={s.id}>
                <h3 className="mb-4 flex items-center gap-3 font-display text-lg font-semibold">
                  <span className={`grid size-7 place-items-center rounded-full text-xs font-bold ${A.solid}`}>{idx + 1}</span>
                  {s.title}
                </h3>

                {s.kind === "single" && (
                  <div className="space-y-3">
                    {s.none_label && (
                      <OptionCard type="radio" name={`step-${s.id}`} selected={chosenOf(s, single) === "none"}
                        onSelect={() => setSingle((p) => ({ ...p, [s.id]: "none" }))} title={s.none_label} desc={s.none_note} price="Included" />
                    )}
                    {s.options.map((o) => (
                      <OptionCard key={o.id} type="radio" name={`step-${s.id}`} selected={chosenOf(s, single) === o.id}
                        onSelect={() => setSingle((p) => ({ ...p, [s.id]: o.id }))} title={o.name} desc={o.description} price={priceLabel(o)} features={o.features} />
                    ))}
                  </div>
                )}

                {s.kind === "multi" && (
                  <div className="space-y-3">
                    {s.options.map((o) => {
                      const on = (multi[s.id] ?? []).includes(o.id);
                      return (
                        <OptionCard key={o.id} type="checkbox" name={`step-${s.id}`} selected={on}
                          onSelect={() => setMulti((p) => {
                            const list = p[s.id] ?? [];
                            return { ...p, [s.id]: on ? list.filter((x) => x !== o.id) : [...list, o.id] };
                          })}
                          title={o.name} desc={o.description} price={priceOf(o) === null ? "On request" : `+${fmt(priceOf(o) as number)}${per}`} features={o.features} />
                      );
                    })}
                  </div>
                )}

                {s.kind === "quantity" && (
                  <div className="space-y-3">
                    {s.options.map((o) => {
                      const q = qty[o.id] ?? 0;
                      const set = (n: number) => setQty((p) => ({ ...p, [o.id]: Math.max(0, Math.min(99, n)) }));
                      return (
                        <div key={o.id} className={`flex items-center gap-4 rounded-lg border p-5 transition ${q > 0 ? `${A.border} ${A.softBg}` : "border-line"}`}>
                          <span className="min-w-0 flex-1">
                            <span className="font-display font-semibold">{o.name}</span>
                            <span className="block text-sm text-muted">{priceLabel(o)} {o.unit ?? "each"}{o.description ? ` · ${o.description}` : ""}</span>
                          </span>
                          <div className="flex items-center gap-2">
                            <button onClick={() => set(q - 1)} disabled={q === 0} aria-label={`Fewer ${o.name}`}
                              className={`grid size-9 place-items-center rounded-full border border-line ${A.hoverBorder} disabled:opacity-30`}><Minus size={14} /></button>
                            <span className="w-7 text-center font-semibold" aria-live="polite">{q}</span>
                            <button onClick={() => set(q + 1)} aria-label={`More ${o.name}`}
                              className={`grid size-9 place-items-center rounded-full border border-line ${A.hoverBorder}`}><Plus size={14} /></button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            ))}
          </motion.div>
        </AnimatePresence>

        <aside id="estimate-summary" className="min-w-0 scroll-mt-24 lg:col-span-4">
          <div className="space-y-6 rounded-lg bg-navy p-6 text-white lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3">
              <p className={`whitespace-nowrap text-xs font-semibold tracking-[0.12em] sm:tracking-[0.25em] ${A.onDark}`}>YOUR ESTIMATE</p>
              {canNgn && (
                <div role="group" aria-label="Currency" className="flex shrink-0 rounded-full border border-white/20 p-0.5 text-xs font-semibold">
                  {(["USD", "NGN"] as const).map((c) => (
                    <button key={c} onClick={() => setCur(c)} aria-pressed={cur === c} className={`whitespace-nowrap rounded-full px-3 py-1 transition ${A.pressed}`}>
                      {c === "USD" ? "$ USD" : "₦ NGN"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Main package and what it includes */}
            {pack && (
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-display text-2xl font-bold leading-tight tracking-tight">{pack.label}</p>
                  <span className="shrink-0 font-semibold">{pack.amount === null ? "On request" : fmt(pack.amount)}</span>
                </div>
                {!!pack.features?.length && (
                  <ul className="mt-3 space-y-2 text-sm text-ice">
                    {pack.features.map((f) => (
                      <li key={f} className="flex gap-2.5"><Check size={16} className={`mt-0.5 shrink-0 ${A.onDark}`} aria-hidden /> {f}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Extras, or everything picked when there is no main package */}
            {extras.length > 0 && (
              <div className={pack ? "border-t border-white/15 pt-5" : ""}>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ice/80">{extrasTitle}</p>
                <ul className="space-y-2 text-sm">
                  {extras.map((l) => (
                    <li key={l.label} className="flex justify-between gap-4">
                      <span className="text-ice">{l.label}</span>
                      <span className="shrink-0 font-semibold">{l.amount === null ? "On request" : fmt(l.amount)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t border-white/15 pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="text-ice/80">{totalLabel}{monthly && " per month"}</span>
                <p className="font-display text-4xl font-extrabold tracking-tight" aria-live="polite"><Rolling value={total} format={fmt} /></p>
              </div>
              {toolsNote && <p className="mt-3 text-xs leading-relaxed text-ice/80">{toolsNote}</p>}
            </div>

            <div className="space-y-2">
              {ready ? (
                <a href={waHref} target="_blank" rel="noopener noreferrer" className={`${action} ${A.solid} hover:brightness-110`}>
                  <FaWhatsapp size={17} aria-hidden /> Send estimate on WhatsApp
                </a>
              ) : (
                <span aria-disabled="true" className={`${action} cursor-not-allowed bg-white/10 text-white/70`}>
                  <FaWhatsapp size={17} aria-hidden /> Send estimate on WhatsApp
                </span>
              )}
              <Link href={ready ? quoteHref : `/contact?service=${contactService}`} className={`${action} border border-white/20 ${A.hoverBorder}`}>
                <FileText size={16} /> Request a formal quote
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={download} disabled={!ready} className={`${action} border border-white/20 ${A.hoverBorder} disabled:opacity-40`}><Download size={15} /> Download</button>
                <button onClick={copy} disabled={!ready} className={`${action} border border-white/20 ${A.hoverBorder} disabled:opacity-40`}>
                  {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            {related.length > 0 && (
              <div className="border-t border-white/15 pt-5">
                <p className={`mb-3 text-xs font-semibold tracking-[0.2em] ${A.onDark}`}>SIMILAR WORK</p>
                <Link href="/work" aria-label="See similar work" className="grid grid-cols-3 gap-2">
                  {related.slice(0, 3).map((src) => (
                    <span key={src} className="relative aspect-[4/5] overflow-hidden rounded-md">
                      <Image src={src} alt="" fill sizes="100px" className="object-cover transition duration-500 hover:scale-105" />
                    </span>
                  ))}
                </Link>
              </div>
            )}
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {ready && inCalc && !summaryVisible && (
          <motion.div initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-white/10 bg-navy/95 px-5 py-3 text-white backdrop-blur lg:hidden">
            <span>
              <span className="block text-[10px] uppercase tracking-wider text-ice/80">Estimate{monthly ? " / month" : ""}</span>
              <span className="font-display text-lg font-bold"><Rolling value={total} format={fmt} /></span>
            </span>
            <a href="#estimate-summary" className={`rounded-full px-5 py-2.5 text-sm font-semibold ${A.solid}`}>Review & send</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}