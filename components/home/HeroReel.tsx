import Image from "next/image";
import Link from "next/link";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { ReelFrame } from "@/components/home/ReelFrame";

export type ReelItem = { slug: string; title: string; cover_url: string | null; practice: "design" | "web" | "ai" };
type Ranked = ReelItem & { rank: number }; // rank = position in the reel (0 is first)

// One size hint for both layouts, so a phone and a desktop each download every image only once
const SIZES = "(min-width:1024px) 22vw, 208px";

function Tile({ p, hidden }: { p: Ranked; hidden?: boolean }) {
  return (
    <Link href={`/work/${p.slug}`} aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined} data-cursor="View project"
      className={`accent-${p.practice} group/tile relative block shrink-0 overflow-hidden rounded-xl border border-line bg-surface ${
        p.practice === "design" ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
      {/* The first four images are on screen straight away, so they load immediately instead of waiting */}
      <Image src={p.cover_url as string} alt={hidden ? "" : p.title} fill sizes={SIZES}
        loading={p.rank < 4 ? "eager" : "lazy"} fetchPriority={p.rank < 2 ? "high" : "auto"}
        className="object-cover object-top transition duration-700 group-hover/tile:scale-[1.05]" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 group-hover/tile:scale-x-100" />
    </Link>
  );
}

// Hero visual: real project covers in motion. Falls back to the illustration until enough projects are published.
export function HeroReel({ items }: { items: ReelItem[] }) {
  const covers: Ranked[] = items.filter((p) => p.cover_url).slice(0, 10).map((p, rank) => ({ ...p, rank }));
  if (covers.length < 4) return <div className="h-[36vh] md:h-[50vh] lg:h-[60vh]"><HeroVisual /></div>;

  const a = covers.filter((_, i) => i % 2 === 0);
  const b = covers.filter((_, i) => i % 2 === 1);
  const fade = "[mask-image:linear-gradient(180deg,transparent,#000_14%,#000_86%,transparent)]";

  return (
    <ReelFrame>
      {/* Tablets and desktop: two tall columns moving in opposite directions */}
      <div className={`hidden h-[calc(100svh-4rem)] max-h-[860px] grid-cols-2 gap-3 overflow-hidden md:grid md:max-lg:max-h-[640px] lg:gap-4 ${fade}`}>
        {[a, b].map((col, c) => (
          <div key={c} className={`flex flex-col gap-4 will-change-transform ${c === 0 ? "reel-up" : "reel-down"}`}>
            {[...col, ...col].map((p, i) => <Tile key={`${p.slug}-${i}`} p={p} hidden={i >= col.length} />)}
          </div>
        ))}
      </div>

      {/* Phones: one strip gliding sideways */}
      <div className="-mx-6 overflow-hidden md:hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="reel-left flex w-max gap-3 will-change-transform">
          {[...covers, ...covers].map((p, i) => (
            <div key={`${p.slug}-${i}`} className="w-40 sm:w-52"><Tile p={{ ...p, practice: "design" }} hidden={i >= covers.length} /></div>
          ))}
        </div>
      </div>
    </ReelFrame>
  );
}
