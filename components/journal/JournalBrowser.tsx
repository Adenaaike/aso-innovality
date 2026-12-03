"use client";
import type { ReactNode } from "react";
import { isPlainClick, useQueryParam } from "@/lib/use-query-param";

export type JournalTab = { value: string; label: string; count: number };
// Each article arrives already drawn by the server in two sizes: "lead" (the big first card) and "card" (the grid)
export type JournalItem = { id: string; category: string; lead: ReactNode; card: ReactNode };

// The category filter and the list of articles under it.
// Filtering happens in the browser, so the Journal page can be saved and served instantly.
export function JournalBrowser({ tabs, items, empty }: { tabs: JournalTab[]; items: JournalItem[]; empty: ReactNode }) {
  const [category, setCategory] = useQueryParam("category", "all");
  const active = tabs.find((t) => t.value === category) ?? tabs[0];
  const shown = active.value === "all" ? items : items.filter((i) => i.category === active.value);
  const [lead, ...rest] = shown;

  return (
    <>
      {tabs.length > 1 && (
        <nav aria-label="Filter by category" className="mt-10 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const on = t.value === active.value;
            return (
              <a key={t.value} href={t.value === "all" ? "/journal" : `/journal?category=${t.value}`}
                onClick={(e) => { if (isPlainClick(e)) { e.preventDefault(); setCategory(t.value); } }}
                aria-current={on ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${on ? "border-fg bg-fg text-bg" : "border-line hover:border-fg/40"}`}>
                {t.label}
                <span className={`rounded-full px-1.5 text-xs ${on ? "bg-bg/15" : "bg-surface text-muted"}`}>{t.count}</span>
              </a>
            );
          })}
        </nav>
      )}

      {!lead ? empty : (
        <>
          <div className="mt-10">{lead.lead}</div>
          {rest.length > 0 && (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((i) => <div key={i.id} className="h-full">{i.card}</div>)}
            </div>
          )}
        </>
      )}
    </>
  );
}
