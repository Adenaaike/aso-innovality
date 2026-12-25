import { NextResponse } from "next/server";
import { serviceClient } from "@/lib/supabase/admin";
import { MAX_DOWNLOADS } from "@/lib/shop";

// Gives a paid buyer a private link to the file. The link stops working after five minutes.
export async function GET(req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const sb = serviceClient();
  if (!sb || !/^[a-f0-9]{64}$/.test(token)) return new Response("Not found", { status: 404 });

  const { data: o } = await sb.from("orders").select("id, reference, product_id, status, downloads").eq("download_token", token).maybeSingle();
  if (!o || o.status !== "paid" || !o.product_id) return new Response("Not found", { status: 404 });
  const back = (why: string) => NextResponse.redirect(new URL(`/shop/thank-you?reference=${o.reference}&problem=${why}`, req.url), 303);
  if (o.downloads >= MAX_DOWNLOADS) return back("limit");

  const { data: f } = await sb.from("product_files").select("path, name").eq("product_id", o.product_id).maybeSingle();
  if (!f) return back("file");
  const { data: signed } = await sb.storage.from("product-files").createSignedUrl(f.path, 300, { download: f.name });
  if (!signed?.signedUrl) return back("file");

  await sb.from("orders").update({ downloads: o.downloads + 1 }).eq("id", o.id);
  return NextResponse.redirect(signed.signedUrl, { status: 303, headers: { "Cache-Control": "no-store" } });
}
