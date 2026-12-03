"use client";
import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

// Wraps the hero reel and adds a pause / play button, so phone and keyboard users can stop the movement too.
// (Hovering with a mouse still pauses it. The button is hidden for visitors who ask for reduced motion,
// because the reel is already still for them.)
export function ReelFrame({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="reel relative" data-paused={paused ? "" : undefined}>
      {children}
      <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label="Pause moving project images"
        className="absolute bottom-3 left-3 z-10 grid size-10 place-items-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/75 motion-reduce:hidden lg:bottom-6 lg:left-4">
        {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
      </button>
    </div>
  );
}
