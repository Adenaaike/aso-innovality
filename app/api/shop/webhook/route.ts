import { createHmac, timingSafeEqual } from "crypto";
import { confirmOrder, paystackKey } from "@/lib/orders";

// Paystack calls this after each payment, so a sale is recorded even if the buyer closes the page.
export async function POST(req: Request) {
  const key = paystackKey();
  if (!key) return new Response("Not ready", { status: 503 });
  const raw = await req.text();
  const mine = Buffer.from(createHmac("sha512", key).update(raw).digest("hex"));
  const theirs = Buffer.from(req.headers.get("x-paystack-signature") ?? "");
  if (mine.length !== theirs.length || !timingSafeEqual(mine, theirs)) return new Response("Bad signature", { status: 401 });

  let event: { event?: string; data?: { reference?: string } };
  try { event = JSON.parse(raw); } catch { return new Response("Bad request", { status: 400 }); }
  if (event.event === "charge.success" && event.data?.reference?.startsWith("ASO-")) {
    const order = await confirmOrder(event.data.reference);
    if (order?.status === "pending") return new Response("Not confirmed yet", { status: 500 }); // Paystack will try again
  }
  return new Response("ok");
}
