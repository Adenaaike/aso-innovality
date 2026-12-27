import type { Metadata } from "next";
import Link from "next/link";
import { getPosts, JOURNAL_CATEGORIES } from "@/lib/journal";
import { PostCard } from "@/components/journal/PostCard";
import { JournalBrowser } from "@/components/journal/JournalBrowser";

// Saved and refreshed every 5 minutes (the category filter now runs in the browser: components/journal/JournalBrowser.tsx)
export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "Creative Journal | Branding, Web Design & AI Insights" },
  description: "Explore practical insights, tutorials, creative processes and business guides covering graphic design, branding, website development and AI automation.",
  alternates: { canonical: "/journal" },
};

export default async function Journal() {
  const posts = await getPosts();

  const tabs = [{ value: "all", label: "All" }, ...JOURNAL_CATEGORIES]
    .map((t) => ({ value: t.value as string, label: t.label as string, count: t.value === "all" ? posts.length : posts.filter((p) => p.category === t.value).length }))
    .filter((t) => t.value === "all" || t.count > 0);

  const items = posts.map((p) => ({ id: p.id, category: p.category as string, lead: <PostCard p={p} large />, card: <PostCard p={p} /> }));

  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">JOURNAL</p>
      <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.25rem,5.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.025em]">
        Ideas, knowledge and inspiration <span className="aso-text-gradient">for the digital age.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Practical insights, creative processes and tutorials where design, technology and business meet, to help you make better creative and digital decisions.
      </p>

      <JournalBrowser tabs={tabs} items={items} empty={
        <div className="mt-12 rounded-lg border border-dashed border-line p-12 text-center">
          <p className="font-display text-xl font-semibold">First articles coming soon.</p>
          <p className="mt-2 text-sm text-muted">In the meantime, explore our work or get an instant estimate.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/work" className="rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-royal hover:text-royal">See our work</Link>
            <Link href="/estimate" className="rounded-full bg-royal px-5 py-2.5 text-sm font-medium text-white hover:bg-bright">Get an estimate</Link>
          </div>
        </div>
      } />
    </div>
  );
}
