"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ImageOff, Pencil, Plus } from "lucide-react";
import { browserClient } from "@/lib/supabase/browser";
import { naira, PRODUCT_STATUSES, type Product, type ProductStatus } from "@/lib/shop";

type Row = Product & { file: { name: string } | null };

export default function AdminShop() {
  const sb = browserClient();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      const { data, error } = await sb.from("products").select("*, file:product_files(name)").order("sort_order").order("created_at", { ascending: false });
      if (error) setError("Couldn’t load products. Has the shop been set up in Supabase yet?");
      else setRows(data as unknown as Row[]);
      setLoading(false);
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function setStatus(p: Row, status: ProductStatus) {
    setError("");
    if (status === "live" && (!p.price_ngn || !p.file)) { setError(`“${p.title}” needs a naira price and a file before it can go on sale.`); return; }
    const { error } = await sb.from("products").update({ status }).eq("id", p.id);
    if (error) setError("Couldn’t update the product. Please try again.");
    else setRows((l) => l.map((r) => (r.id === p.id ? { ...r, status } : r)));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-3xl font-bold">Shop</h1>
        <Link href="/admin/shop/new" className="inline-flex items-center gap-2 rounded-full bg-royal px-5 py-2.5 text-sm font-medium text-white hover:bg-bright"><Plus size={16} /> New product</Link>
      </div>
      {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {loading && <p className="text-sm text-muted">Loading…</p>}
      {!loading && !error && !rows.length && <p className="rounded-sm border border-dashed border-line p-8 text-center text-sm text-muted">No products yet. Click “New product” to add your first one.</p>}
      {rows.length > 0 && (
        <ul className="divide-y divide-line rounded-sm border border-line">
          {rows.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-sm bg-surface">
                {p.cover_url ? <img src={p.cover_url} alt="" className="size-full object-cover" /> // eslint-disable-line @next/next/no-img-element
                  : <ImageOff size={18} className="text-muted" />}
              </div>
              <div className="min-w-0 grow basis-[calc(100%-5rem)] sm:basis-0">
                <p className="truncate font-display font-semibold">{p.title}</p>
                <p className="text-xs text-muted">{p.kind} · {p.price_ngn ? naira(p.price_ngn) : "No price"} · {p.file ? p.file.name : "No file yet"}</p>
              </div>
              <select aria-label={`Status of ${p.title}`} value={p.status} onChange={(e) => setStatus(p, e.target.value as ProductStatus)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium ${p.status === "live" ? "border-royal bg-royal text-white" : "border-line bg-bg"}`}>
                {PRODUCT_STATUSES.map((s) => <option key={s.value} value={s.value} className="bg-bg text-fg">{s.label}</option>)}
              </select>
              <Link href={`/admin/shop/${p.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium hover:border-royal hover:text-royal"><Pencil size={14} /> Edit</Link>
            </li>
          ))}
        </ul>
      )}
      <p className="text-xs text-muted">Changes show on the shop within about 5 minutes. Sales are under <Link href="/admin/orders" className="underline hover:text-royal">Orders</Link>.</p>
    </div>
  );
}
