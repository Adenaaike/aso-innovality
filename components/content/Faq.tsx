import Link from "next/link";
import { Plus } from "lucide-react";
import type { Faq } from "@/lib/content";

export function FaqSection({ items }: { items: Faq[] }) {
  if (!items.length) return null;
  const ld = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-24" aria-labelledby="faq-title">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">FAQ</p>
          <h2 id="faq-title" className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-tight">Questions clients often ask</h2>
          <p className="mt-3 text-sm text-muted">Can’t find your answer? <Link href="/contact" className="text-royal underline dark:text-light-azure">Get in touch</Link>.</p>
        </div>
        <div className="divide-y divide-line border-y border-line lg:col-span-8">
          {items.map((f) => (
            <details key={f.id} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold tracking-tight transition group-hover:text-royal md:text-xl dark:group-hover:text-light-azure [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-royal transition group-open:rotate-45 group-open:border-royal group-open:bg-royal group-open:text-white dark:text-light-azure"><Plus size={18} /></span>
              </summary>
              <p className="mt-3 max-w-3xl whitespace-pre-line text-base leading-relaxed text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}