import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, Download } from "lucide-react";
import { confirmOrder } from "@/lib/orders";
import { MAX_DOWNLOADS } from "@/lib/shop";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "Your order", robots: { index: false, follow: false }, referrer: "no-referrer" };

const PROBLEMS: Record<string, string> = {
  limit: `This order has already been downloaded ${MAX_DOWNLOADS} times. Message us and we’ll open it again for you.`,
  file: "The file couldn’t open just now. Please try again, or message us and we’ll send it to you.",
};

export default async function ThankYou({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const reference = typeof q.reference === "string" ? q.reference : "";
  const problem = typeof q.problem === "string" ? PROBLEMS[q.problem] : undefined;
  const [order, settings] = await Promise.all([reference ? confirmOrder(reference) : null, getSettings()]);
  const paid = order?.status === "paid";
  const wa = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(`Hi ASO, I need help with my order ${order?.reference ?? ""}`.trim())}`;
  const left = order ? Math.max(0, MAX_DOWNLOADS - order.downloads) : 0;
  const solid = "inline-flex items-center justify-center gap-2 rounded-full bg-royal px-8 py-4 font-semibold text-white transition hover:bg-bright";

  return (
    <div className="mx-auto max-w-2xl px-6 pt-36 pb-28 text-center">
      {paid ? <CheckCircle2 size={48} className="mx-auto text-royal dark:text-light-azure" aria-hidden /> : <Clock size={48} className="mx-auto text-muted" aria-hidden />}
      <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
        {paid ? "Thank you. It’s yours." : order ? "Payment not confirmed yet" : "Order not found"}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        {paid ? order.product_title
          : order ? "If you’ve just paid, wait a minute and check again. If you cancelled, you haven’t bought anything."
          : "Please open the link from your payment, or message us and we’ll find your order."}
      </p>
      {problem && <p role="alert" className="mt-6 rounded-xl border border-line bg-surface p-4 text-sm">{problem}</p>}

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {/* Plain links on purpose: the download must not start by itself */}
        {paid && left > 0 && <a href={`/api/shop/download/${order.download_token}`} className={solid}><Download size={18} /> Download your file</a>}
        {order && !paid && <a href={`/shop/thank-you?reference=${order.reference}`} className={solid}>Check again</a>}
        <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full border border-line px-8 py-4 font-semibold transition hover:border-royal hover:text-royal">Get help on WhatsApp</a>
      </div>

      {paid && <p className="mt-6 text-sm text-muted">{left} of {MAX_DOWNLOADS} downloads left. Save this page’s link so you can come back to it.</p>}
      {order && <p className="mt-2 break-all text-xs text-muted">Order number: {order.reference}</p>}
      <Link href="/shop" className="mt-10 inline-block text-sm font-medium text-royal hover:underline dark:text-light-azure">Back to the shop</Link>
    </div>
  );
}
