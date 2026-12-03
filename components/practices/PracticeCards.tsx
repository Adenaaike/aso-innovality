import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRACTICES } from "@/lib/practices";

// The three practices as wide rows (same pattern as the homepage)
export function PracticeCards({ heading = true }: { heading?: boolean }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24" aria-labelledby={heading ? "practices-title" : undefined}>
      {heading && (
        <>
          <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">THREE PRACTICES, ONE STUDIO</p>
          <h2 id="practices-title" className="mt-5 max-w-4xl font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-tight">
            Everything your brand needs to <span className="text-royal dark:text-light-azure">look, work and grow.</span>
          </h2>
        </>
      )}
      <ul className="mt-12 border-b border-line">
        {PRACTICES.map((p, i) => {
          const Icon = p.Icon;
          return (
            <li key={p.key} className={`accent-${p.key} practice-row group relative isolate border-t border-line`}>
              <div className="grid gap-5 px-5 py-9 md:grid-cols-12 md:items-center md:gap-8 md:px-8">
                <div className="flex items-center gap-5 md:col-span-5">
                  <span aria-hidden className="outline-number font-display text-5xl font-extrabold leading-none md:text-6xl">0{i + 1}</span>
                  <div>
                    <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.3em] text-muted"><Icon size={14} className="accent-text" />{p.word}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">{p.title}</h3>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-muted md:col-span-4">{p.text}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold md:col-span-3 md:justify-end">
                  <Link href={p.href} className="accent-text inline-flex items-center gap-1 after:absolute after:inset-0">
                    Explore <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link href={`${p.href}#estimate`} className="relative z-10 text-muted hover:text-fg">Get an estimate</Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
