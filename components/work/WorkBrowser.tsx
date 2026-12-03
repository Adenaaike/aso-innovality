"use client";
import type { ProjectCard } from "@/lib/projects";
import { WorkGallery } from "@/components/work/WorkGallery";
import { isPlainClick, useQueryParam } from "@/lib/use-query-param";

export type WorkTab = { key: string; label: string; cats: string[] | null };

// The practice filter (All work / Design / Web & SEO / AI & Automation) and the gallery under it.
// Filtering happens in the browser, so the Work page can be saved and served instantly.
export function WorkBrowser({ projects, tabs: allTabs }: { projects: ProjectCard[]; tabs: WorkTab[] }) {
  const [practice, setPractice] = useQueryParam("practice", "all");

  const inTab = (cats: string[] | null) =>
    cats ? projects.filter((p) => p.category && cats.includes(p.category.name)) : projects;

  // Only show practice tabs that have projects (plus "All work")
  const tabs = allTabs.map((t) => ({ ...t, count: inTab(t.cats).length })).filter((t) => t.key === "all" || t.count > 0);
  const active = tabs.find((t) => t.key === practice) ?? tabs[0];
  const shown = inTab(active.cats);

  return (
    <>
      {tabs.length > 1 && (
        <nav aria-label="Filter by practice" className="mt-10 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const on = t.key === active.key;
            return (
              <a key={t.key} href={t.key === "all" ? "/work" : `/work?practice=${t.key}`}
                onClick={(e) => { if (isPlainClick(e)) { e.preventDefault(); setPractice(t.key); } }}
                aria-current={on ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${on ? "border-fg bg-fg text-bg" : "border-line hover:border-fg/40"}`}>
                {t.label}
                <span className={`rounded-full px-1.5 text-xs ${on ? "bg-bg/15" : "bg-surface text-muted"}`}>{t.count}</span>
              </a>
            );
          })}
        </nav>
      )}

      <div className="mt-8"><WorkGallery key={active.key} projects={shown} /></div>
    </>
  );
}
