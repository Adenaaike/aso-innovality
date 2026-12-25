"use client";
import { useEffect, useState } from "react";
import { Copy, RefreshCw, RotateCcw } from "lucide-react";
import { browserClient } from "@/lib/supabase/browser";
import { MAX_DOWNLOADS, naira } from "@/lib/shop";

type Order = { id: string; reference: string; product_title: string; email: string; amount_ngn: number; status: "pending" | "paid"; downloads: number; created_at: string; paid_at: string | null };

export default function AdminOrders() {
  const sb = browserClient();
  const [rows, setRows] = useState<Order[]>([]);
  const [all, setAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const [turn, setTurn] = useState(0); // goes up by one to load again

  useEffect(() => {
    (async () => {
      const { data, error } = await sb.from("orders").select("id, reference, product_title, email, amount_ngn, status, downloads, created_at, paid_at")
        .order("created_at", { ascending: false }).limit(500);
      if (error) setError("Couldn’t load orders. Has the shop been set up in Supabase yet?"); else { setError(""); setRows(data as Order[]); }
      setLoading(false);
    })();
  }, [sb, turn]);

  async function reset(o: Order) {
    const { error } = await sb.from("orders").update({ downloads: 0 }).eq("id", o.id);
    if (error) setError("Couldn’t reset the downloads."); else setRows((l) => l.map((r) => (r.id === o.id ? { ...r, downloads: 0 } : r)));
  }
  async function copy(o: Order) {
    await navigator.clipboard.writeText(`${window.location.origin}/shop/thank-you?reference=${o.reference}`);
    setCopied(o.id); setTimeout(() => setCopied(""), 2000);
  }

  const paid = rows.filter((r) => r.status === "paid");
  const shown = all ? rows : paid;
  const chip = "inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium hover:border-royal hover:text-royal";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-3xl font-bold">Orders</h1>
        <button onClick={() => { setLoading(true); setTurn((n) => n + 1); }} className="inline-flex items-center gap-1.5 text-sm font-medium text-royal hover:underline dark:text-light-azure"><RefreshCw size={14} /> Refresh</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-sm border border-line bg-surface p-6"><p className="text-xs uppercase tracking-wider text-muted">Paid orders</p><p className="mt-2 font-display text-3xl font-bold">{paid.length}</p></div>
        <div className="rounded-sm border border-line bg-surface p-6"><p className="text-xs uppercase tracking-wider text-muted">Sales, before Paystack’s fee</p><p className="mt-2 font-display text-3xl font-bold">{naira(paid.reduce((s, r) => s + r.amount_ngn, 0))}</p></div>
      </div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} className="accent-royal" /> Also show people who started but didn’t pay</label>
      {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {loading && <p className="text-sm text-muted">Loading…</p>}
      {!loading && !error && !shown.length && <p className="rounded-sm border border-dashed border-line p-8 text-center text-sm text-muted">No orders yet.</p>}
      {shown.length > 0 && (
        <ul className="divide-y divide-line rounded-sm border border-line">
          {shown.map((o) => (
            <li key={o.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className="min-w-0 grow basis-full break-words sm:basis-0">
                <p className="font-display font-semibold">{o.product_title} <span className="font-normal text-muted">· {naira(o.amount_ngn)}</span></p>
                <p className="mt-0.5 text-xs text-muted">{o.email} · {new Date(o.paid_at ?? o.created_at).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}{o.status === "paid" ? ` · ${o.downloads} of ${MAX_DOWNLOADS} downloads used` : " · Not paid"}</p>
              </div>
              {o.status === "paid" && (
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => copy(o)} className={chip}><Copy size={13} /> {copied === o.id ? "Copied" : "Copy buyer’s link"}</button>
                  {o.downloads > 0 && <button onClick={() => reset(o)} className={chip}><RotateCcw size={13} /> Reset downloads</button>}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
