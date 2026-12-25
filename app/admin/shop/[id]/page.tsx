"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowLeft, FileCheck2, ImageOff, Loader2, Trash2, Upload, X } from "lucide-react";
import { browserClient } from "@/lib/supabase/browser";
import { shrinkImage } from "@/lib/shrink-image";
import { slugify } from "@/lib/journal";
import { PRODUCT_STATUSES, type Product } from "@/lib/shop";

type Form = {
  title: string; slug: string; kind: string; tagline: string; description: string; includes: string;
  price_ngn: string; price_usd: string; status: string; sort_order: string; cover_url: string; images: string[];
};
type SaleFile = { path: string; name: string; size: number };
const EMPTY: Form = { title: "", slug: "", kind: "PDF", tagline: "", description: "", includes: "", price_ngn: "", price_usd: "", status: "hidden", sort_order: "0", cover_url: "", images: [] };
const IMAGE_MB = 8, FILE_MB = 50; // 50 MB is the biggest single file on Supabase's free plan
const unique = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; // so a new upload never replaces another file
const mb = (n: number) => `${(n / 1048576).toFixed(1)} MB`;

export default function EditProduct() {
  const { id } = useParams<{ id: string }>();
  const isNew = id === "new";
  const router = useRouter();
  const sb = browserClient();
  const [form, setForm] = useState<Form>(EMPTY);
  const [file, setFile] = useState<SaleFile | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [loading, setLoading] = useState(!isNew);
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));
  const fail = (e: unknown) => setMsg({ ok: false, text: e instanceof Error ? e.message : "Something went wrong." });

  useEffect(() => {
    if (isNew) return;
    (async () => {
      const { data } = await sb.from("products").select("*, file:product_files(path, name, size)").eq("id", id).maybeSingle();
      if (!data) setMsg({ ok: false, text: "Product not found." });
      else {
        const p = data as unknown as Product & { file: SaleFile | null };
        setForm({
          title: p.title, slug: p.slug, kind: p.kind, tagline: p.tagline ?? "", description: p.description ?? "", includes: p.includes.join("\n"),
          price_ngn: p.price_ngn ? String(p.price_ngn) : "", price_usd: p.price_usd ? String(p.price_usd) : "", status: p.status,
          sort_order: String(p.sort_order), cover_url: p.cover_url ?? "", images: p.images,
        });
        setFile(p.file); setSlugTouched(true);
      }
      setLoading(false);
    })();
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function save(e: FormEvent) {
    e.preventDefault(); setMsg(null);
    const slug = slugify(form.slug || form.title);
    const ngn = form.price_ngn ? Number(form.price_ngn.replace(/[, ]/g, "")) : null;
    const usd = form.price_usd ? Number(form.price_usd.replace(/[, ]/g, "")) : null;
    if (!form.title.trim() || !slug) return setMsg({ ok: false, text: "Please add a title." });
    if (slug === "thank-you") return setMsg({ ok: false, text: "Please choose a different web address." });
    if (ngn !== null && (!Number.isInteger(ngn) || ngn < 100)) return setMsg({ ok: false, text: "The naira price should be a whole number, 100 or more." });
    if (usd !== null && !(usd >= 0)) return setMsg({ ok: false, text: "The dollar price should be a number, like 8." });
    if (form.status === "live" && (!ngn || !file)) return setMsg({ ok: false, text: "Add a naira price and the file before you put this on sale." });

    const row = {
      title: form.title.trim(), slug, kind: form.kind.trim() || "Download", tagline: form.tagline.trim() || null, description: form.description.trim() || null,
      includes: form.includes.split("\n").map((x) => x.trim()).filter(Boolean), price_ngn: ngn, price_usd: usd,
      status: form.status, sort_order: Number(form.sort_order) || 0, updated_at: new Date().toISOString(),
    };
    setBusy("save");
    const res = isNew ? await sb.from("products").insert(row).select("id").single() : await sb.from("products").update(row).eq("id", id).select("id").single();
    setBusy("");
    if (res.error) return setMsg({ ok: false, text: res.error.code === "23505" ? "Another product already uses that web address." : res.error.message });
    if (isNew) { router.replace(`/admin/shop/${res.data.id}`); return; }
    set("slug", slug); setMsg({ ok: true, text: "Saved." });
  }

  async function putImage(original: File) {
    if (!original.type.startsWith("image/")) throw new Error(`“${original.name}” isn’t a picture.`);
    const f = await shrinkImage(original);
    if (f.size > IMAGE_MB * 1048576) throw new Error(`“${f.name}” is over ${IMAGE_MB} MB. Please make it smaller first.`);
    const path = `products/${id}/${unique()}.${f.name.split(".").pop()?.toLowerCase() || "jpg"}`;
    const { error } = await sb.storage.from("portfolio").upload(path, f, { cacheControl: "31536000", contentType: f.type });
    if (error) throw new Error(error.message);
    return sb.storage.from("portfolio").getPublicUrl(path).data.publicUrl;
  }
  async function patch(change: Partial<Pick<Form, "cover_url" | "images">>, text: string) {
    const { error } = await sb.from("products").update(change).eq("id", id);
    if (error) throw new Error(error.message);
    setForm((f) => ({ ...f, ...change })); setMsg({ ok: true, text });
  }
  const pick = (kind: string, run: (files: File[]) => Promise<void>) => async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []); e.target.value = "";
    if (!files.length) return;
    setBusy(kind); setMsg(null);
    try { await run(files); } catch (err) { fail(err); } finally { setBusy(""); }
  };

  const onCover = pick("cover", async ([f]) => patch({ cover_url: await putImage(f) }, "Cover updated."));
  const onImages = pick("images", async (files) => {
    const urls: string[] = [];
    for (const f of files) urls.push(await putImage(f));
    await patch({ images: [...form.images, ...urls] }, "Pictures added.");
  });
  const onFile = pick("file", async ([f]) => {
    if (f.size > FILE_MB * 1048576) throw new Error(`That file is ${mb(f.size)}. The most you can upload is ${FILE_MB} MB.`);
    const path = `${id}/${unique()}-${f.name.replace(/[^A-Za-z0-9._-]+/g, "-")}`;
    const up = await sb.storage.from("product-files").upload(path, f, { contentType: f.type || "application/octet-stream" });
    if (up.error) throw new Error(up.error.message);
    const next = { path, name: f.name, size: f.size };
    const { error } = await sb.from("product_files").upsert({ product_id: id, ...next, updated_at: new Date().toISOString() });
    if (error) throw new Error(error.message);
    if (file) await sb.storage.from("product-files").remove([file.path]); // the old version is no longer needed
    setFile(next); setMsg({ ok: true, text: "File uploaded. Buyers will get this version." });
  });

  async function remove() {
    if (!confirm(`Delete “${form.title}”? People who already bought it won’t be able to download it again. To only take it off the shop, set it to Hidden instead.`)) return;
    if (file) await sb.storage.from("product-files").remove([file.path]);
    const { error } = await sb.from("products").delete().eq("id", id);
    if (error) fail(new Error("Couldn’t delete the product.")); else router.replace("/admin/shop");
  }

  if (loading) return <p className="text-sm text-muted">Loading…</p>;
  const input = "w-full rounded-sm border border-line bg-bg p-3 text-sm focus:border-royal focus:outline-none";
  const label = "mb-1 block text-sm font-medium";
  const fileBtn = `inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium focus-within:border-royal hover:border-royal hover:text-royal ${busy ? "pointer-events-none opacity-60" : ""}`;
  const icon = (k: string) => (busy === k ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />);
  const note = msg && <p role={msg.ok ? "status" : "alert"} className={`text-sm ${msg.ok ? "text-royal dark:text-light-azure" : "text-red-600 dark:text-red-400"}`}>{msg.text}</p>;

  return (
    <div className="space-y-8">
      <Link href="/admin/shop" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-royal"><ArrowLeft size={14} /> All products</Link>
      <h1 className="font-display text-3xl font-bold">{isNew ? "New product" : form.title || "Edit product"}</h1>
      {note}
      <form onSubmit={save} className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <div><label htmlFor="title" className={label}>Title *</label>
            <input id="title" value={form.title} className={input} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value, slug: slugTouched ? f.slug : slugify(e.target.value) }))} /></div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="slug" className={label}>Web address (/shop/…)</label>
              <input id="slug" value={form.slug} className={input} onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }} /></div>
            <div><label htmlFor="kind" className={label}>Type</label>
              <input id="kind" list="kinds" value={form.kind} className={input} onChange={(e) => set("kind", e.target.value)} />
              <datalist id="kinds">{["PDF", "Photoshop plugin", "PSD template", "Bundle"].map((k) => <option key={k} value={k} />)}</datalist></div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="ngn" className={label}>Price in naira (what buyers pay)</label>
              <input id="ngn" inputMode="numeric" value={form.price_ngn} className={input} placeholder="5000" onChange={(e) => set("price_ngn", e.target.value)} /></div>
            <div><label htmlFor="usd" className={label}>Price in dollars (shown as a guide)</label>
              <input id="usd" inputMode="decimal" value={form.price_usd} className={input} placeholder="8" onChange={(e) => set("price_usd", e.target.value)} /></div>
          </div>
          <div><label htmlFor="tagline" className={label}>One-line summary</label>
            <textarea id="tagline" rows={2} value={form.tagline} className={input} onChange={(e) => set("tagline", e.target.value)} /></div>
          <div><label htmlFor="includes" className={label}>What the buyer gets</label>
            <textarea id="includes" rows={5} value={form.includes} className={input} placeholder={"One per line, e.g.\n18 tested prompts\nPDF, 40 pages"} onChange={(e) => set("includes", e.target.value)} /></div>
          <div><label htmlFor="description" className={label}>Full description</label>
            <textarea id="description" rows={10} value={form.description} className={input} placeholder="Who it’s for and how to use it. Start a line with ## to make a heading." onChange={(e) => set("description", e.target.value)} /></div>
        </div>
        <aside className="lg:col-span-4">
          <div className="space-y-4 rounded-sm border border-line bg-surface p-5 lg:sticky lg:top-24">
            <div><label htmlFor="status" className={label}>Status</label>
              <select id="status" value={form.status} className={input} onChange={(e) => set("status", e.target.value)}>
                {PRODUCT_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select></div>
            <div><label htmlFor="order" className={label}>Sort order</label>
              <input id="order" type="number" value={form.sort_order} className={input} onChange={(e) => set("sort_order", e.target.value)} />
              <p className="mt-1 text-xs text-muted">Lower numbers appear first.</p></div>
            <button disabled={!!busy} className="w-full rounded-full bg-royal px-6 py-3 text-sm font-medium text-white hover:bg-bright disabled:opacity-60">
              {busy === "save" ? "Saving…" : isNew ? "Create product" : "Save changes"}</button>
          </div>
        </aside>
      </form>

      {isNew ? <p className="rounded-sm border border-dashed border-line p-6 text-center text-sm text-muted">Create the product first, then you can add its file and pictures.</p> : (
        <>
          <section className="space-y-3 rounded-sm border border-line p-5">
            <h2 className="font-display text-xl font-bold">The file buyers download</h2>
            {file ? <p className="flex items-center gap-2 text-sm"><FileCheck2 size={16} className="shrink-0 text-royal" /> <span className="break-all">{file.name}</span> <span className="shrink-0 text-muted">({mb(file.size)})</span></p>
              : <p className="text-sm text-muted">No file yet. Put plugins and several files together in one .zip.</p>}
            <label className={fileBtn}>{icon("file")} {file ? "Replace file" : "Upload file"}<input type="file" className="sr-only" onChange={onFile} disabled={!!busy} /></label>
            <p className="text-xs text-muted">Up to {FILE_MB} MB. This is private: only people who paid can open it.</p>
          </section>
          <section className="space-y-4 rounded-sm border border-line p-5">
            <h2 className="font-display text-xl font-bold">Pictures</h2>
            <div className="flex flex-wrap items-center gap-4">
              <div className="grid aspect-[4/3] w-56 place-items-center overflow-hidden rounded-sm bg-surface">
                {form.cover_url ? <img src={form.cover_url} alt="Cover" className="size-full object-cover" /> // eslint-disable-line @next/next/no-img-element
                  : <ImageOff size={22} className="text-muted" />}
              </div>
              <div className="space-y-2">
                <label className={fileBtn}>{icon("cover")} {form.cover_url ? "Replace cover" : "Upload cover"}<input type="file" accept="image/*" className="sr-only" onChange={onCover} disabled={!!busy} /></label>
                <p className="text-xs text-muted">Best size: 1600 x 1200.</p>
              </div>
            </div>
            <label className={fileBtn}>{icon("images")} Add inside pictures<input type="file" accept="image/*" multiple className="sr-only" onChange={onImages} disabled={!!busy} /></label>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {form.images.map((u, i) => (
                <li key={u} className="relative">
                  <img src={u} alt={`Inside picture ${i + 1}`} className="aspect-[4/3] w-full rounded-sm bg-surface object-contain" /> {/* eslint-disable-line @next/next/no-img-element */}
                  <button type="button" aria-label={`Remove picture ${i + 1}`} onClick={() => patch({ images: form.images.filter((x) => x !== u) }, "Picture removed.").catch(fail)}
                    className="absolute top-1.5 right-1.5 grid size-7 place-items-center rounded-full bg-navy/80 text-white hover:bg-red-600"><X size={14} /></button>
                </li>
              ))}
            </ul>
          </section>
          {note}
          <button type="button" onClick={remove} className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-red-600"><Trash2 size={15} /> Delete this product</button>
        </>
      )}
    </div>
  );
}
