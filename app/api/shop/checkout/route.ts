import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { z } from "zod";
import { serviceClient } from "@/lib/supabase/admin";
import { paystack, paystackKey } from "@/lib/orders";
import { site } from "@/lib/site";

const schema = z.object({ slug: z.string().min(1).max(100), email: z.string().trim().toLowerCase().max(200).pipe(z.email()) });
const PER_HOUR = 8;
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("Please enter a valid email address.", 422);
  const { slug, email } = parsed.data;

  const sb = serviceClient();
  if (!sb || !paystackKey()) return fail("Online payment isn’t ready yet. Please buy on WhatsApp.", 503);

  // The price always comes from the database, never from the visitor's browser
  const { data: p } = await sb.from("products").select("id, slug, title, price_ngn, status, file:product_files(path)").eq("slug", slug).maybeSingle();
  if (!p || p.status !== "live" || !p.price_ngn || !p.file || (Array.isArray(p.file) && !p.file.length)) return fail("This product isn’t on sale right now.", 409);

  const { count } = await sb.from("orders").select("id", { count: "exact", head: true })
    .eq("email", email).gte("created_at", new Date(Date.now() - 3600_000).toISOString());
  if ((count ?? 0) >= PER_HOUR) return fail("Too many tries. Please wait a little, or message me on WhatsApp.", 429);

  const reference = `ASO-${randomBytes(16).toString("hex")}`;
  const { error } = await sb.from("orders").insert({
    reference, product_id: p.id, product_title: p.title, email, amount_ngn: p.price_ngn, download_token: randomBytes(32).toString("hex"),
  });
  if (error) return fail("Couldn’t start your order. Please try again.", 500);

  const tx = await paystack<{ authorization_url: string }>("/transaction/initialize", {
    method: "POST",
    body: JSON.stringify({
      email, amount: p.price_ngn * 100, currency: "NGN", reference, // Paystack counts in kobo
      callback_url: `${site.url}/shop/thank-you`,
      metadata: { product: p.title, cancel_action: `${site.url}/shop/${p.slug}` },
    }),
  });
  if (!tx?.authorization_url) return fail("The payment page couldn’t open. Please try again, or buy on WhatsApp.", 502);
  return NextResponse.json({ url: tx.authorization_url });
}
