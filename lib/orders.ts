import "server-only";
import { serviceClient } from "@/lib/supabase/admin";
import { site } from "@/lib/site";

// Everything about payments happens here, on the server, so buyers can't change prices or skip paying.

export type Order = {
  id: string; reference: string; product_id: string | null; product_title: string; email: string;
  amount_ngn: number; status: "pending" | "paid"; download_token: string; downloads: number;
};

export const paystackKey = () => process.env.PAYSTACK_SECRET_KEY?.trim() || null;

export async function paystack<T>(path: string, init?: RequestInit): Promise<T | null> {
  const key = paystackKey();
  if (!key) return null;
  try {
    const res = await fetch(`https://api.paystack.co${path}`, {
      ...init, cache: "no-store", signal: AbortSignal.timeout(15_000),
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    });
    const json = (await res.json()) as { status: boolean; data: T };
    return res.ok && json.status ? json.data : null;
  } catch { return null; }
}

type Verified = { status: string; reference: string; amount: number; currency: string };

// Asks Paystack directly whether an order was really paid, in full and in naira, before unlocking the file.
export async function confirmOrder(reference: string): Promise<Order | null> {
  const sb = serviceClient();
  if (!sb || !/^[A-Za-z0-9-]{10,80}$/.test(reference)) return null;
  const { data } = await sb.from("orders").select("*").eq("reference", reference).maybeSingle();
  const order = data as Order | null;
  if (!order || order.status === "paid") return order;

  const tx = await paystack<Verified>(`/transaction/verify/${encodeURIComponent(reference)}`);
  const paid = tx?.status === "success" && tx.reference === reference && tx.currency === "NGN" && tx.amount >= order.amount_ngn * 100;
  if (!paid) return order;

  // Only the first check to get here changes the row, so the email is sent once
  const { data: changed } = await sb.from("orders").update({ status: "paid", paid_at: new Date().toISOString() })
    .eq("id", order.id).eq("status", "pending").select("*").maybeSingle();
  if (changed) await emailOrder(changed as Order);
  return { ...order, status: "paid" };
}

// Optional: sends the download link to the buyer and tells you about the sale (needs the Resend settings in Netlify)
async function emailOrder(o: Order) {
  const key = process.env.RESEND_API_KEY, from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) return;
  const send = (to: string, subject: string, text: string) => fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: site.email, subject, text }),
  }).catch(() => {});
  const link = `${site.url}/shop/thank-you?reference=${o.reference}`;
  await Promise.all([
    send(o.email, `Your download: ${o.product_title}`, `Thank you for your order.\n\nDownload ${o.product_title} here:\n${link}\n\nOrder number: ${o.reference}\n\nAny problem? Just reply to this email.`),
    send(site.email, `New sale: ${o.product_title}`, `${o.email} paid NGN ${o.amount_ngn.toLocaleString("en-NG")} for ${o.product_title}.\nOrder number: ${o.reference}`),
  ]);
}
