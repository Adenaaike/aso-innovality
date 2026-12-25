"use client";
import { useState, type FormEvent } from "react";
import { Loader2, Lock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

// Buy button. With Paystack connected it opens the payment page; until then it opens WhatsApp.
export function BuyBox({ slug, price, payOnline, whatsapp }: { slug: string; price: string; payOnline: boolean; whatsapp: string }) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function pay(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/shop/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, email }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.url) throw new Error(json.error ?? "Something went wrong. Please try again.");
      window.location.assign(json.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  const main = "inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal px-8 py-4 font-semibold text-white shadow-[0_14px_40px_-14px_var(--color-royal)] transition hover:bg-bright disabled:opacity-60";
  if (!payOnline) {
    return <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={main}><FaWhatsapp size={18} /> Buy on WhatsApp</a>;
  }

  return (
    <form onSubmit={pay} className="space-y-3">
      <div>
        <label htmlFor="buy-email" className="mb-1.5 block text-sm font-semibold">Your email address</label>
        <input id="buy-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-describedby="buy-note"
          className="w-full rounded-xl border border-line bg-bg p-3 focus:border-royal focus:outline-none" />
      </div>
      <button disabled={busy} className={main}>
        {busy ? <><Loader2 size={18} className="animate-spin" /> Opening payment…</> : <>Buy now for {price}</>}
      </button>
      {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      <p id="buy-note" className="flex items-start gap-2 text-xs leading-relaxed text-muted">
        <Lock size={13} className="mt-0.5 shrink-0" /> Secure payment by Paystack. You get your download as soon as payment is confirmed.
      </p>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-royal">
        <FaWhatsapp size={15} /> Question before you buy?
      </a>
    </form>
  );
}
