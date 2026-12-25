import { ASO, INNOVALITY } from "@/components/Logo";

// The logo building itself, letter by letter. Each letter is cut out of the real logo, so the shapes are exactly the same.
// The movement itself is in app/globals.css (look for "logo-").
const cut = (path: string) => path.split(/(?=M)/).map((x) => x.trim()).filter(Boolean);
const big = cut(ASO), small = cut(INNOVALITY);

// A and O each have a hole, which has to stay with its letter
const TOP = [big[0] + big[1], big[2], big[3] + big[4]]; // A S O
const BOTTOM = [small[0], small[1], small[2], small[3] + small[4], small[5], small[6] + small[7], small[8], small[9], small[10], small[11]]; // I N N O V A L I T Y

export function AnimatedLogo({ className = "h-24" }: { className?: string }) {
  return (
    <svg viewBox="10 16 742 452" fill="currentColor" fillRule="evenodd" aria-hidden focusable="false"
      className={`logo-whole block w-auto shrink-0 overflow-visible ${className}`}>
      {TOP.map((d, i) => <path key={i} d={d} className="logo-top" style={{ animationDelay: `${0.08 + i * 0.13}s` }} />)}
      {BOTTOM.map((d, i) => <path key={i} d={d} className="logo-bottom" style={{ animationDelay: `${0.62 + i * 0.04}s` }} />)}
    </svg>
  );
}
