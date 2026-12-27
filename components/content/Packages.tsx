import Link from "next/link";
import { Check } from "lucide-react";
import type { Package } from "@/lib/content";

export function Packages({ items }: { items: Package[] }) {
  if (!items.length) return null;
  const hasPopular = items.some((p) => p.highlighted);

  return (
    <section className="glow-one" aria-labelledby="packages-title">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">WAYS TO WORK TOGETHER</p>
        <h2 id="packages-title" className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-tight">Flexible engagements for every stage.</h2>
        <div className={`mt-10 grid gap-5 ${items.length >= 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
          {items.map((p) => (
            // Only the "Most popular" package is glass, so people look at it first
            <div key={p.id}
              className={`flex flex-col p-7 md:p-8 ${p.highlighted ? "glass-card accent-design" : "rounded-3xl border border-line transition duration-300 hover:border-royal"}`}>
              {p.highlighted
                ? <span className="mb-4 w-fit rounded-full bg-royal px-3 py-1.5 text-xs font-semibold text-white">Most popular</span>
                : hasPopular && <span aria-hidden className="hidden h-11 lg:block" />}
              <h3 className="font-display text-2xl font-bold tracking-tight">{p.name}</h3>
              {p.tagline && <p className={`mt-2 text-[15px] leading-snug ${p.highlighted ? "text-[#33414F] dark:text-[#DFE8F2]" : "text-muted"}`}>{p.tagline}</p>}
              {p.price_from && <p className="mt-5 font-display text-4xl font-extrabold tracking-tight">{p.price_from}</p>}
              {p.features.length > 0 && (
                <ul className="mt-6 space-y-3 text-[15px] leading-snug">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check size={17} className={`mt-0.5 shrink-0 ${p.highlighted ? "glass-ink" : "text-royal dark:text-light-azure"}`} />{f}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-auto pt-8">
                <Link href="/contact" aria-label={`Get started with ${p.name}`}
                  className={`inline-flex rounded-full px-6 py-3 text-sm font-semibold transition ${p.highlighted ? "bg-royal text-white hover:bg-bright" : "border border-fg/25 hover:border-royal hover:text-royal dark:hover:text-light-azure"}`}>
                  Get started
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
