import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ImageOff } from "lucide-react";
import { dollars, getProduct, naira } from "@/lib/shop";
import { paystackKey } from "@/lib/orders";
import { getSettings } from "@/lib/settings";
import { site } from "@/lib/site";
import { BuyBox } from "@/components/shop/BuyBox";
import { Markdown } from "@/components/journal/Markdown";
import { ProjectGallery } from "@/components/work/ProjectGallery";

export const revalidate = 300;
type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() { return []; } // each page is made on its first visit, then saved

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  if (!p) return {};
  const description = p.tagline ?? `${p.title}, a digital download by ASO INNOVALITY.`;
  return {
    title: p.title, description, alternates: { canonical: `/shop/${p.slug}` },
    openGraph: { title: p.title, description, images: p.cover_url ? [{ url: p.cover_url }] : undefined },
  };
}

export default async function ProductPage({ params }: Props) {
  const [p, settings] = await Promise.all([getProduct((await params).slug), getSettings()]);
  if (!p) notFound();

  const live = p.status === "live" && !!p.price_ngn;
  const wa = (text: string) => `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(text)}`;
  const gallery = p.images.map((url, i) => ({ id: url, url, alt: `${p.title}, picture ${i + 1}`, caption: null, kind: "full", sort_order: i }));
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.title, description: p.tagline ?? undefined, image: p.cover_url ? new URL(p.cover_url, site.url).href : undefined,
    brand: { "@type": "Brand", name: site.brand },
    ...(live && { offers: { "@type": "Offer", price: p.price_ngn, priceCurrency: "NGN", availability: "https://schema.org/InStock", url: `${site.url}/shop/${p.slug}` } }),
  };

  return (
    <article className="mx-auto max-w-7xl px-6 pt-28 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Link href="/shop" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-royal"><ArrowLeft size={14} /> All products</Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl bg-surface">
            {p.cover_url
              ? <Image src={p.cover_url} alt={p.title} width={1600} height={1600} loading="eager" sizes="(min-width:1024px) 58vw, 100vw" className="h-auto w-full" />
              : <div className="grid aspect-[4/3] place-items-center text-muted"><ImageOff size={28} aria-hidden /></div>}
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-royal dark:text-light-azure">{p.kind}</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">{p.title}</h1>
            {p.tagline && <p className="mt-4 text-lg leading-relaxed text-muted">{p.tagline}</p>}
            {live && (
              <p className="mt-6 font-display text-3xl font-bold tracking-normal">
                {naira(p.price_ngn!)}
                {p.price_usd ? <span className="ml-3 text-base font-medium text-muted">about {dollars(p.price_usd)}</span> : null}
              </p>
            )}
            {p.includes.length > 0 && (
              <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm">
                {p.includes.map((x) => <li key={x} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-royal dark:text-light-azure" />{x}</li>)}
              </ul>
            )}
            <div className="mt-8">
              {live
                ? <BuyBox slug={p.slug} price={naira(p.price_ngn!)} payOnline={!!paystackKey()} whatsapp={wa(`Hi ASO, I’d like to buy “${p.title}”.`)} />
                : <a href={wa(`Hi ASO, please tell me when “${p.title}” is ready.`)} target="_blank" rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full border border-line px-8 py-4 font-semibold transition hover:border-royal hover:text-royal">Coming soon. Tell me when it’s ready</a>}
              {live && <p className="mt-4 text-sm text-muted">Because this is a digital file, there are no refunds after download, unless the file is faulty.</p>}
            </div>
          </div>
        </div>
      </div>

      {p.description && <div className="mt-20 max-w-3xl"><Markdown>{p.description}</Markdown></div>}
      {gallery.length > 0 && (
        <section className="mt-20" aria-labelledby="inside-title">
          <h2 id="inside-title" className="mb-8 font-display text-2xl font-bold">A look inside</h2>
          <ProjectGallery images={gallery} title={p.title} />
        </section>
      )}
    </article>
  );
}
