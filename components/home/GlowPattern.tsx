"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatedLogo } from "@/components/AnimatedLogo";
import { SYMBOL } from "@/components/Logo";

// The story, on repeat: symbols glow at random, every symbol lights up, then the ASO logo builds itself.
const ROWS = 2, COLS = 52; // extra symbols run off the edge on wide screens
const SERVICES = ["design", "web", "ai"] as const; // blue, red, yellow
const STEP = 1300;       // how often the random glows move
const GLOW_STEPS = 7;    // how many moves before every symbol lights up
const ALL = 2300;        // how long every symbol stays lit
const LOGO = 4800;       // how long the logo has: about 2 seconds to build, then time to read it
const PAUSE = 700;       // the fade between the pattern and the logo
const START = Array.from({ length: 21 }, (_, i) => i * 5 + (i % 2)); // about one symbol in five

// The arch, drawn a little bigger than the symbol, so the light runs just outside it
const OUTLINE = "M120 -18A138 138 0 0 1 258 120V348H-18V120A138 138 0 0 1 120 -18Z";

type Scene = "glow" | "all" | "clear" | "logo" | "leave"; // clear and leave are the short pauses around the logo

// About half of the glows move: to the next symbol, or across to the other row
function move(now: number[]) {
  const next = [...now];
  next.forEach((at, i) => {
    if (Math.random() < 0.5) return;
    const col = at % COLS, row = Math.floor(at / COLS);
    const side = Math.random() < 0.5 ? -1 : 1;
    const to = Math.random() < 0.4 ? (1 - row) * COLS + col : row * COLS + ((col + side + COLS) % COLS);
    if (!next.includes(to)) next[i] = to;
  });
  return next;
}

export function GlowPattern() {
  const [lit, setLit] = useState(START);
  const [scene, setScene] = useState<Scene>("glow");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const glow = (left: number) => {
      setScene("glow");
      setLit(move);
      timer = setTimeout(() => (left > 1 ? glow(left - 1) : all()), STEP);
    };
    const all = () => { setScene("all"); timer = setTimeout(clear, ALL); };
    const clear = () => { setScene("clear"); timer = setTimeout(logo, PAUSE); };
    const logo = () => { setScene("logo"); timer = setTimeout(leave, LOGO); };
    const leave = () => { setScene("leave"); timer = setTimeout(() => glow(GLOW_STEPS), PAUSE); };
    // It only runs while the pattern is on the screen
    const seen = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) glow(GLOW_STEPS); else setScene("glow");
    });
    seen.observe(box.current);
    return () => { clearTimeout(timer); seen.disconnect(); };
  }, []);

  const away = scene === "clear" || scene === "logo" || scene === "leave"; // the pattern is hidden

  const colour = (r: number, c: number) => {
    if (scene === "all" || scene === "clear") return SERVICES[(c + r) % 3];
    const i = scene === "glow" ? lit.indexOf(r * COLS + c) : -1;
    return i < 0 ? undefined : SERVICES[i % 3];
  };

  return (
    <div ref={box} aria-hidden className="relative overflow-hidden bg-navy py-8 text-white">
      <div className="glow-row" data-hide={away}>
        {Array.from({ length: ROWS }, (_, r) => (
          <div key={r} className={`flex w-max gap-[18px] ${r ? "mt-[18px] -ml-[25px]" : ""}`}>
            {Array.from({ length: COLS }, (_, c) => (
              <svg key={c} viewBox="0 0 240 330" width="32" height="44" fill="currentColor" className="glow-mark shrink-0 overflow-visible"
                data-glow={colour(r, c)} style={scene === "all" ? { transitionDelay: `${c * 28}ms` } : undefined}>
                <path d={SYMBOL} />
                {/* The light that travels around the symbol: a long soft tail, a brighter middle and a shining tip */}
                <g className="trace" fill="none" strokeLinecap="round">
                  {[42, 24, 8].map((l) => <path key={l} d={OUTLINE} pathLength={100} strokeDasharray={`${l} ${100 - l}`} style={{ "--l": l } as React.CSSProperties} />)}
                </g>
              </svg>
            ))}
          </div>
        ))}
      </div>
      {(scene === "logo" || scene === "leave") && (
        <div data-leave={scene === "leave"} className="glow-logo absolute inset-0 grid place-items-center"><AnimatedLogo id="pattern-logo" className="h-16 md:h-20" /></div>
      )}
    </div>
  );
}
