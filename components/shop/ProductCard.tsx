import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { dollars, naira, type Product } from "@/lib/shop";

export function ProductCard({ p, eager }: { p: Product; eager?: boolean }) {
  return (
    <Link href={`/shop/${p.slug}`} data-cursor="View" className="glow-card accent-design group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        {p.cover_url
          ? <Image src={p.cover_url} alt={p.title} fill loading={eager ? "eager" : "lazy"} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-[1.04]" />
          : <span className="grid size-full place-items-center text-muted"><ImageOff size={24} aria-hidden /></span>}
        {p.status === "coming_soon" && <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold text-white">Coming soon</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal dark:text-light-azure">{p.kind}</p>
        <h2 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight">{p.title}</h2>
        {p.tagline && <p className="mt-2 text-sm leading-relaxed text-muted">{p.tagline}</p>}
        <p className="mt-auto pt-5 font-display text-lg font-bold">
          {p.status === "coming_soon" ? "Coming soon" : p.price_ngn ? naira(p.price_ngn) : ""}
          {p.status === "live" && p.price_usd ? <span className="ml-2 text-sm font-medium text-muted">about {dollars(p.price_usd)}</span> : null}
        </p>
      </div>
    </Link>
  );
}
