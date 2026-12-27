import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/projects";
import { WorkBrowser, type WorkTab } from "@/components/work/WorkBrowser";
import { CtaBand } from "@/components/CtaBand";
import { designHub, webHub, aiHub } from "@/lib/hubs";

// Saved and refreshed every 5 minutes (the practice filter now runs in the browser: components/work/WorkBrowser.tsx)
export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "Creative Portfolio | Branding, Graphic Design & Web Development" },
  description: "Explore branding, graphic design, advertising campaigns, social media designs and website projects from ASO INNOVALITY.",
  alternates: { canonical: "/work" },
};

const TABS: WorkTab[] = [
  { key: "all", label: "All work", cats: null },
  { key: "design", label: "Design & branding", cats: designHub.categories },
  { key: "web", label: "Web & digital", cats: webHub.categories },
  { key: "ai", label: "AI & automation", cats: aiHub.categories },
];

export default async function Work() {
  const projects = await getPublishedProjects();

  return (
    <>
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">OUR WORK</p>
      <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.25rem,5.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.025em]">
        Ideas brought to life <span className="aso-text-gradient">through design and technology.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Visual identities, marketing campaigns and digital experiences, created for our clients and for our own studio brands. Every project is a different challenge and a chance to explore ideas with thoughtful execution.
      </p>

      <WorkBrowser projects={projects} tabs={TABS} />
    </div>

    <CtaBand title="Have a project in mind?" accent="Let’s create something together."
      primaryLabel="Start a project" secondaryLabel="Get an instant estimate" secondaryHref="/estimate" />
    </>
  );
}
