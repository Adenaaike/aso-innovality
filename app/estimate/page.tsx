import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRACTICES } from "@/lib/practices";

export const metadata: Metadata = {
  title: "Instant Cost Estimate — Design, Web & AI Automation",
  description: "Get an instant estimate for a design project, a website or an automation with ASO INNOVALITY. Choose a practice and price it in about 60 seconds.",
  alternates: { canonical: "/estimate" },
};

export default function EstimateChooser() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">INSTANT ESTIMATE</p>
      <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.25rem,5.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.025em]">
        What would you like <span className="aso-text-gradient">to price?</span>
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        Choose a practice to open its calculator. It takes about 60 seconds, and you can send the estimate straight to me on WhatsApp.
      </p>

      <ul className="mt-14 border-b border-line">
        {PRACTICES.map((p, i) => {
          const Icon = p.Icon;
          return (
            <li key={p.key} className={`accent-${p.key} practice-row group relative isolate border-t border-line`}>
              <Link href={`${p.href}#estimate`} className="grid gap-5 px-5 py-10 md:grid-cols-12 md:items-center md:gap-8 md:px-8">
                <div className="flex items-center gap-5 md:col-span-6">
                  <span aria-hidden className="outline-number font-display text-5xl font-extrabold leading-none md:text-6xl">0{i + 1}</span>
                  <div>
                    <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.3em] text-muted"><Icon size={14} className="accent-text" />{p.title.toUpperCase()}</p>
                    <h2 className="mt-1 font-display text-2xl font-bold tracking-tight md:text-4xl">{p.estimateLabel}</h2>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-muted md:col-span-4">{p.text}</p>
                <span className="accent-text inline-flex items-center gap-1.5 text-sm font-semibold md:col-span-2 md:justify-end">
                  Open calculator <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}