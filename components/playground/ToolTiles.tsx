import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RemixButton } from "@/components/remix/RemixButton";
import { PLAYGROUND_TOOLS } from "@/lib/playground";

// Clear glass tiles, one for each Playground tool, with a small drawing of what it does.
// The drawings avoid the three service colours as backgrounds (blue = design, red = website, gold = automation).

const display = "var(--font-bricolage), system-ui, sans-serif";
type Tile = { label: string; text: string; bg: string; art: ReactNode };

const pencil = (x: number) => <path d={`M${x} 82l2-9 15-15 7 7-15 15z`} fill="none" stroke="#0E8F86" strokeWidth="2.5" strokeLinejoin="round" />;

const TILES: Record<string, Omit<Tile, "label">> = {
  "brand-quiz": {
    text: "Six quick questions reveal your brand’s character.", bg: "#FBD9C4",
    art: <g fill="#6B2F4A" transform="translate(-6 0)">
      <circle cx="49" cy="70" r="17" />
      <rect x="78" y="54" width="32" height="32" rx="5" />
      <circle cx="145" cy="70" r="25" fill="none" stroke="#6B2F4A" strokeWidth="3" />
      <path d="M145 54l14 27h-28z" />
      <path transform="translate(12 0)" d="M190 52c5 0 8 5 7 10 5-2 10 1 11 6s-4 8-9 8c3 4 1 9-3 11s-9-1-10-5c-3 4-8 4-11 1s-2-9 2-11c-5-1-8-5-6-9s7-6 11-3c-1-5 3-8 8-8z" />
    </g>,
  },
  remix: {
    text: "See this website in your brand’s colours and fonts.", bg: "#E9F3E6",
    art: <>
      <defs>
        <linearGradient id="tile-r1" x2="1" y2="1"><stop stopColor="#FF5A5F" /><stop offset="1" stopColor="#00A699" /></linearGradient>
        <linearGradient id="tile-r2" x2="1" y2="1"><stop stopColor="#2F5A8F" /><stop offset="1" stopColor="#5B7DB1" /></linearGradient>
        <linearGradient id="tile-r3" x2="1" y2="1"><stop stopColor="#C8102E" /><stop offset="1" stopColor="#F2A900" /></linearGradient>
      </defs>
      {[["r1", 33, -7], ["r2", 91, 0], ["r3", 149, 7]].map(([k, x, r]) => (
        <g key={k} transform={`rotate(${r} ${Number(x) + 29} 70)`}>
          <rect x={Number(x)} y="37" width="58" height="72" rx="8" fill="#3b4a3a" opacity="0.14" />
          <rect x={Number(x)} y="33" width="58" height="72" rx="8" fill="#fff" />
          <rect x={Number(x) + 7} y="40" width="44" height="26" rx="4" fill={`url(#tile-${k})`} />
          <rect x={Number(x) + 7} y="74" width="44" height="5" rx="2.5" fill="#D5DBE2" />
          <rect x={Number(x) + 7} y="85" width="26" height="5" rx="2.5" fill="#D5DBE2" />
        </g>
      ))}
    </>,
  },
  "typography-lab": {
    text: "Play with fonts and see how they feel.", bg: "#6A3FE0",
    art: <g fill="#fff" fontSize="56">
      <text x="24" y="89" fontFamily={display} fontWeight="800" letterSpacing="-3">Aa</text>
      <text x="99" y="89" fontFamily="Georgia, serif" fontStyle="italic" fontSize="50" fill="#CDFB6A">Aa</text>
      <text x="159" y="89" fontFamily="var(--font-inter), system-ui, sans-serif" fontWeight="300" fontSize="50">Aa</text>
    </g>,
  },
  palette: {
    text: "Make colour palettes for your brand.", bg: "#FFD9E8",
    art: null, // full-width stripes, drawn below
  },
  "colour-match": {
    text: "Find the exact colour before time runs out.", bg: "#2A1238",
    art: <>
      <rect x="51" y="37" width="66" height="66" rx="15" fill="#F06CC0" />
      <circle cx="145" cy="53" r="15" fill="#E88BD0" /><circle cx="181" cy="53" r="15" fill="#F06CC0" />
      <circle cx="145" cy="88" r="15" fill="#C65BE0" /><circle cx="181" cy="88" r="15" fill="#F7A3B5" />
    </>,
  },
  memory: {
    text: "Flip the cards and match every pair.", bg: "#0E8F86",
    art: <>
      {[30, 77, 124, 171].map((x, i) => (
        <rect key={x} x={x} y="43" width="39" height="54" rx="7" fill="#fff" fillOpacity={i % 2 ? 1 : 0.2} stroke="#fff" strokeOpacity={i % 2 ? 0 : 0.4} />
      ))}
      {pencil(84)}{pencil(178)}
    </>,
  },
  "logo-detective": {
    text: "Look at a logo and name its type.", bg: "#17443A",
    art: <>
      <g fill="#BFE8CF">
        <path d="M46 88V52h11l12 20V52h10v36H68L56 68v20z" />
        <path d="M170 52a18 18 0 1 0 0 36 18 18 0 0 0 0-36zm0 11a7 7 0 1 1 0 14 7 7 0 0 1 0-14z" fillRule="evenodd" />
      </g>
      <circle cx="119" cy="66" r="27" fill="#17443A" stroke="#fff" strokeWidth="6" />
      <path d="M139 87l19 21" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <path d="M119 50l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#D8F79A" />
    </>,
  },
  prompts: {
    text: "Stuck for ideas? Get a design challenge.", bg: "#DDF4A8",
    art: <g fontFamily={display} fontWeight="700" fontSize="15">
      <rect x="24" y="27" width="90" height="28" rx="14" fill="#26401B" /><text x="39" y="46" fill="#fff">A poster</text>
      <rect x="62" y="60" width="96" height="28" rx="14" fill="#fff" /><text x="77" y="79" fill="#26401B">for a café</text>
      <rect x="88" y="93" width="130" height="28" rx="14" fill="#26401B" /><text x="103" y="112" fill="#fff">in two colours</text>
    </g>,
  },
  monogram: {
    text: "Turn your initials into a mark.", bg: "#4A2A63",
    art: <g fontFamily={display} fontWeight="800" fontSize="32" textAnchor="middle" letterSpacing="-2">
      <circle cx="82" cy="70" r="35" fill="#fff" /><text x="81" y="81" fill="#4A2A63">AS</text>
      <rect x="128" y="37" width="66" height="66" rx="16" fill="none" stroke="#F3C6E8" strokeWidth="4" /><text x="160" y="81" fill="#F3C6E8">AS</text>
    </g>,
  },
  "carousel-splitter": {
    text: "Cut one wide image into a smooth swipe.", bg: "#EFE6FA",
    art: <>
      <defs><linearGradient id="tile-c" gradientUnits="userSpaceOnUse" x1="30" y1="0" x2="210" y2="60"><stop stopColor="#FFB199" /><stop offset="0.5" stopColor="#D766B5" /><stop offset="1" stopColor="#5E3BC4" /></linearGradient></defs>
      {[30, 92, 154].map((x) => <rect key={x} x={x} y="35" width="56" height="70" rx="6" fill="url(#tile-c)" />)}
      <path d="M30 88c22-24 42-24 62-6 M86 78c4 5 6 4 6 4 M92 82c20 16 36 12 56-6 M154 71c20-16 38-14 56 4" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </>,
  },
  "link-preview": {
    text: "See how your link looks on Google and WhatsApp.", bg: "#CDEAE3",
    art: <>
      <rect x="55" y="22" width="130" height="99" rx="10" fill="#1E5A50" opacity="0.13" />
      <rect x="55" y="18" width="130" height="99" rx="10" fill="#fff" />
      <path d="M55 28a10 10 0 0 1 10-10h110a10 10 0 0 1 10 10v43H55z" fill="#5BB8A4" />
      <circle cx="87" cy="40" r="8" fill="#fff" /><path d="M55 71l37-20 21 12 27-24 45 32z" fill="#1E5A50" />
      <rect x="66" y="82" width="86" height="7" rx="3.5" fill="#1E5A50" /><rect x="66" y="96" width="56" height="6" rx="3" fill="#C3D3CF" />
    </>,
  },
  "time-saved": {
    text: "Find out how much time automation gives back.", bg: "#F9D3E3",
    art: <>
      <circle cx="120" cy="70" r="43" fill="#fff" />
      <path d="M120 70V27a43 43 0 0 1 37 64z" fill="#C04C8A" />
      <circle cx="120" cy="70" r="43" fill="none" stroke="#5A1D3F" strokeWidth="6" />
      <path d="M120 43v27l20 12" fill="none" stroke="#5A1D3F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>,
  },
};

function Art({ id, colours }: { id: string; colours: string[] }) {
  if (id === "palette") return (
    <span className="flex h-full">{["#FFD9E8", "#FF8FB8", "#B84A8C", "#4C7D6D", "#BFE3B4"].map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</span>
  );
  return (
    <svg viewBox="0 0 240 140" className="size-full" focusable="false">
      {id === "wall"
        ? Array.from({ length: 32 }, (_, i) => <rect key={i} x={26 + (i % 8) * 24} y={24 + Math.floor(i / 8) * 24} width="20" height="20" rx="4.5" fill={colours[i] ?? "#fff"} />)
        : TILES[id].art}
    </svg>
  );
}

export function ToolTiles({ ids, onPage = false, colours = [], className = "" }: {
  ids: string[];        // which tools, in order; "wall" is the Idea Wall
  onPage?: boolean;     // true on the Playground page, where a tile jumps down to its tool
  colours?: string[];   // the real Idea Wall colours
  className?: string;
}) {
  const Title = onPage ? "span" : "h3";
  return (
    <ul className={`grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 ${className}`}>
      {ids.map((id) => {
        const tool = PLAYGROUND_TOOLS.find((t) => t.id === id);
        if (id !== "wall" && (!tool || !TILES[id])) return null;
        const label = tool?.label ?? "The Idea Wall";
        const text = tool ? TILES[id].text : "Add one colour a day to a wall made by visitors.";
        const card = "glass-card glass-clear glass-lift group flex h-full w-full flex-col p-2.5 text-left md:p-4";
        const inside = (
          <>
            <span aria-hidden className="block h-28 w-full shrink-0 overflow-hidden rounded-xl md:h-40" style={{ background: tool ? TILES[id].bg : "#ECE6F7" }}>
              <Art id={id} colours={colours} />
            </span>
            <span className="mt-3 flex w-full items-start justify-between gap-2 px-1 md:mt-4">
              <Title className="font-display text-base font-bold leading-tight tracking-tight md:text-xl">{label}</Title>
              <ArrowUpRight aria-hidden size={18} className="mt-1 hidden shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:block" />
            </span>
            <span className="mt-1.5 hidden px-1 pb-1 text-sm leading-snug text-muted dark:text-ice md:block">{text}</span>
          </>
        );
        return (
          <li key={id}>
            {id === "remix" && !onPage
              ? <RemixButton className={card}>{inside}</RemixButton>
              : onPage
                ? <a href={`#${id}`} className={card}>{inside}</a>
                : <Link href={id === "wall" ? "/wall" : `/playground#${id}`} className={card}>{inside}</Link>}
          </li>
        );
      })}
    </ul>
  );
}
