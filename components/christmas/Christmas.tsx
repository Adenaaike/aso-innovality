"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import "./christmas.css";

// Christmas decorations. They switch themselves off after this moment: the end of 15 January, Lagos time.
const LAST_MOMENT = new Date("2027-01-16T00:00:00+01:00").getTime();

// True while the decorations should show: before the end date, and never in the admin
function useChristmas() {
  const pathname = usePathname();
  const [on, setOn] = useState(false);
  useEffect(() => setOn(Date.now() < LAST_MOMENT), []);
  return on && !pathname.startsWith("/admin");
}

// 1. The lights under the menu. Each bulb belongs to one of 16 groups that glow one after another,
// so the light travels from left to right.
const RED = "#E8283F", GREEN = "#22B455", GOLD = "#FFC533", WIRE = "#2F7D4A";
const COLOURS = [RED, GREEN, GOLD, RED, GREEN];
const LOOPS = Array.from({ length: 32 }, (_, i) => i * 80); // 32 loops of wire, 80 px each
const BULBS = LOOPS.flatMap((x, i) => [20, 40, 60].map((dx, j) => ({ n: i * 3 + j, x: x + dx, y: dx === 40 ? 18 : 13.5 })));
const GROUPS = Array.from({ length: 16 }, (_, g) => BULBS.filter((b) => b.n % 16 === g));

export function ChristmasLights() {
  if (!useChristmas()) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-16 h-12 overflow-hidden">
      <svg width="2560" height="48" viewBox="0 0 2560 48" className="block max-w-none">
        {LOOPS.map((x) => <path key={x} d={`M${x} 0Q${x + 40} 36 ${x + 80} 0`} fill="none" stroke={WIRE} strokeWidth="2" />)}
        {GROUPS.map((bulbs, g) => (
          <g key={g} className="xmas-glow" style={{ animationDelay: `${g * 0.1 - 1.6}s` }}>
            {bulbs.map((b) => (
              <g key={b.n}>
                <rect x={b.x - 2.5} y={b.y} width="5" height="4" fill={WIRE} />
                <ellipse cx={b.x} cy={b.y + 10} rx="5" ry="7" fill={COLOURS[b.n % 5]} />
              </g>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}

// 2. The Santa hat that sits on the logo
export function SantaHat() {
  if (!useChristmas()) return null;
  return (
    <svg aria-hidden viewBox="0 0 38 30" className="pointer-events-none absolute -top-2 -left-1.5 w-6 max-w-none -rotate-[14deg]">
      <path d="M6 23C8 9 17 2 25 4c6 1 9 7 9 13-4-5-7-6-9-5 2 4 3 7 3 11z" fill="#D7263D" />
      <rect x="3" y="21" width="28" height="7" rx="3.5" fill="#fff" stroke="#9FB0C4" strokeWidth="1" />
      <circle cx="34" cy="18" r="4" fill="#fff" stroke="#9FB0C4" strokeWidth="1" />
    </svg>
  );
}

// 3. The light snow and the sleigh, over the whole page. Nothing here can be clicked.
const FLAKES = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37) % 100}%`, size: 3 + (i % 3), time: `${9 + (i % 5) * 1.5}s`, delay: `-${(i * 1.3).toFixed(1)}s`,
}));

export function ChristmasSky() {
  if (!useChristmas()) return null;
  return (
    <div aria-hidden className="xmas-sky pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {FLAKES.map((f, i) => (
        <span key={i} className={`xmas-flake bg-[#8FBCE8] dark:bg-white ${i > 13 ? "hidden md:block" : ""}`}
          style={{ left: f.left, width: f.size, height: f.size, animationDuration: f.time, animationDelay: f.delay }} />
      ))}
      <svg viewBox="0 0 110 62" className="xmas-sleigh w-20 md:w-28">
        <path d="M30 14c8-8 20-4 20 10v8H22c-2-7 2-13 8-18z" fill="#1E9E4A" />
        <circle cx="66" cy="16" r="7" fill="#F2C6A0" />
        <path d="M59 13c1-9 10-12 15-5l-1 5z" fill="#D7263D" />
        <path d="M58 18c2 10 14 10 16 0z" fill="#fff" stroke="#9FB0C4" strokeWidth="0.8" />
        <path d="M56 25h20l4 10H54z" fill="#D7263D" />
        <path d="M12 24c4 8 10 8 18 8h52c6 0 8-4 8-8h6c0 14-8 24-20 24H34C20 48 12 38 12 24z" fill="#D7263D" />
        <path d="M16 56h76c8 0 12-4 12-10M34 48v8M76 48v8" stroke="#FFC533" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}
