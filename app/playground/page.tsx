import type { Metadata } from "next";
import type { ReactNode } from "react";
import { TypographyLab } from "@/components/playground/TypographyLab";
import { ToolTiles } from "@/components/playground/ToolTiles";
import { WallStrip } from "@/components/wall/WallStrip";
import { PaletteGenerator } from "@/components/playground/PaletteGenerator";
import { ColourMatch } from "@/components/playground/ColourMatch";
import { PromptGenerator } from "@/components/playground/PromptGenerator";
import { DesignMemory } from "@/components/playground/DesignMemory";
import { LogoDetective } from "@/components/playground/LogoDetective";
import { MonogramMaker } from "@/components/playground/MonogramMaker";
import { TimeSavedCalculator } from "@/components/playground/TimeSavedCalculator";
import { CarouselSplitter } from "@/components/playground/CarouselSplitter";
import { LinkPreviewTester } from "@/components/playground/LinkPreviewTester";
  import { BrandQuiz } from "@/components/playground/BrandQuiz";
  import { RemixTool } from "@/components/playground/RemixTool";
import { PLAYGROUND_SECTIONS, PLAYGROUND_TOOLS } from "@/lib/playground";

export const metadata: Metadata = {
  title: { absolute: "Free Creative Tools & Design Resources | ASO Playground" },
  description: "Explore free interactive design tools, colour generators, typography experiments, creative games and productivity tools.",
  alternates: { canonical: "/playground" },
};

const EL: Record<string, ReactNode> = {
  "typography-lab": <TypographyLab />,
  palette: <PaletteGenerator />,
  "colour-match": <ColourMatch />,
  memory: <DesignMemory />,
  "logo-detective": <LogoDetective />,
  prompts: <PromptGenerator />,
  monogram: <MonogramMaker />,
  "time-saved": <TimeSavedCalculator />,
  "carousel-splitter": <CarouselSplitter />,
  "link-preview": <LinkPreviewTester />,
      "brand-quiz": <BrandQuiz />,
    remix: <RemixTool />,
};

export default function Playground() {
  const sections = PLAYGROUND_SECTIONS
    .map((s) => ({ ...s, tools: PLAYGROUND_TOOLS.filter((t) => t.practice === s.key && EL[t.id]) }))
    .filter((s) => s.tools.length > 0);

  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <p className="eyebrow-rule text-xs font-semibold tracking-[0.3em] text-royal dark:text-light-azure">THE CREATIVE PLAYGROUND</p>
      <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.25rem,5.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.025em]">
        Explore. Experiment. <span className="aso-text-gradient">Create.</span>
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">A growing collection of free interactive tools and creative experiments. Whether you’re a designer, an entrepreneur or simply curious, there’s something here to inspire your next idea.</p>

      {/* One tile per tool. Tapping a tile jumps down to that tool */}
      <nav aria-label="Playground tools" className="mt-10 mb-20">
        <ToolTiles onPage ids={sections.flatMap((s) => s.tools.map((t) => t.id))} className="lg:grid-cols-4" />
      </nav>

      <div className="space-y-32">
        {sections.map((s) => (
          <section key={s.key} className={`accent-${s.key}`} aria-labelledby={`sec-${s.key}`}>
            <div className="mb-10 border-b border-line pb-6">
              <h2 id={`sec-${s.key}`} className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.04] tracking-tight">
                <span className="accent-text-gradient">{s.title}</span>
              </h2>
              <p className="mt-2 max-w-xl text-muted">{s.text}</p>
            </div>
            <div className="space-y-10">
              {s.tools.map((t) => (
                <div key={t.id} id={t.id} className="tool-frame scroll-mt-24">
                  <p aria-hidden className="mb-6 flex items-center gap-3 font-display text-sm font-bold text-muted">
                    <span className="accent-text">{String(PLAYGROUND_TOOLS.findIndex((x) => x.id === t.id) + 1).padStart(2, "0")}</span>
                    <span className="h-px flex-1 bg-line" />
                    <span>{String(PLAYGROUND_TOOLS.length).padStart(2, "0")}</span>
                  </p>
                  {EL[t.id]}
                </div>
              ))}
            </div>
          </section>
        ))}
            <div className="mt-32 -mx-6"><WallStrip /></div>
      </div>
    </div>
  );
}