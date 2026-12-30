import { WORDS_TWO_LINES } from "@/components/Logo";

// The logo building itself: the arch rises, the round hole opens, the S cuts through from right to left,
// then the words come up letter by letter. It ends as exactly the real logo.
// The movement itself is in app/globals.css (look for "logo-").
const parts = WORDS_TWO_LINES.split(/(?=M)/).map((x) => x.trim()).filter(Boolean);

// How many pieces each letter has (A and O are drawn in two): A S O, then I N N O V A L I T Y
const LETTERS = [2, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1].map((n, i, all) => {
  const start = all.slice(0, i).reduce((a, b) => a + b, 0);
  return parts.slice(start, start + n).join("");
});

// Give each copy on a page its own id, so their cut-outs never mix
export function AnimatedLogo({ className = "h-24", id = "logo-cuts" }: { className?: string; id?: string }) {
  return (
    <svg viewBox="0 0 1059.3 330" fill="currentColor" aria-hidden focusable="false" className={`block w-auto shrink-0 overflow-visible ${className}`}>
      <defs>
        {/* White shows the arch, black cuts it: the round hole and the S */}
        <mask id={id} maskUnits="userSpaceOnUse" x="-10" y="-10" width="260" height="350">
          <rect x="-10" y="-10" width="260" height="350" fill="#fff" />
          <circle cx="120" cy="92" r="48" fill="#000" className="logo-hole" />
          <path d="M250 174H100A29 29 0 0 0 100 232H140A29 29 0 0 1 140 290H-10" pathLength={1} fill="none" stroke="#000" strokeWidth="24" className="logo-cut" />
        </mask>
      </defs>
      <g mask={`url(#${id})`}><path d="M0 330V120A120 120 0 0 1 240 120V330Z" className="logo-arch" /></g>
      {LETTERS.map((d, i) => <path key={i} d={d} className="logo-letter" style={{ animationDelay: `${0.95 + i * 0.035}s` }} />)}
    </svg>
  );
}
