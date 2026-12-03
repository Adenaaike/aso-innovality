import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/projects";
import { WorkBrowser, type WorkTab } from "@/components/work/WorkBrowser";
import { designHub, webHub, aiHub } from "@/lib/hubs";

// Saved and refreshed every 5 minutes (the practice filter now runs in the browser: components/work/WorkBrowser.tsx)
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Work — Brand Identity, Design, Web & Automation Portfolio",
  description: "Brand identity, campaigns, carousels, photo manipulation, websites and automation by Adenaike Sodiq Olusegun (ASO INNOVALITY), a creative designer and studio in Lagos, Nigeria.",
  alternates: { canonical: "/work" },
};

const TABS: WorkTab[] = [
  { key: "all", label: "All work", cats: null },
  { key: "design", label: "Design", cats: designHub.categories },
  { key: "web", label: "Web & SEO", cats: webHub.categories },
  { key: "ai", label: "AI & Automation", cats: aiHub.categories },
];

export default async function Work() {
  const projects = await getPublishedProjects();

  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">SELECTED WORK</p>
      <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.25rem,5.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.025em]">
        Brand identities, campaigns and carousels, <span className="aso-text-gradient">and now websites and automations.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Real projects for organisations, ministries and businesses in Nigeria, Belgium and beyond, across my three practices.
      </p>

      <WorkBrowser projects={projects} tabs={TABS} />
    </div>
  );
}
