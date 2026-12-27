import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/shop";
import { ProductCard } from "@/components/shop/ProductCard";

export const revalidate = 300; // new products and prices show within 5 minutes

export const metadata: Metadata = {
  title: { absolute: "Digital Design Resources & Creative Templates | ASO" },
  description: "Discover digital design resources, creative templates, downloadable tools and assets from ASO INNOVALITY.",
  alternates: { canonical: "/shop" },
};

export default async function Shop() {
  const products = await getProducts();
  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">SHOP</p>
      <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.25rem,5.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.025em]">
        Creative resources for <span className="aso-text-gradient">your next big idea.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">Digital products designed to support your design process, improve your workflow and help you create better visual content. Buy once and keep the file.</p>

      {products.length ? (
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => <li key={p.id}><ProductCard p={p} eager={i < 3} /></li>)}
        </ul>
      ) : (
        <div className="mt-12 rounded-lg border border-dashed border-line p-12 text-center">
          <p className="font-display text-xl font-semibold">The first products are coming soon.</p>
          <Link href="/work" className="mt-6 inline-block rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-royal hover:text-royal">See our work</Link>
        </div>
      )}
    </div>
  );
}
