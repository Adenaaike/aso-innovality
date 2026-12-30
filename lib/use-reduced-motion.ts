"use client";
import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

// Tell React when the visitor changes the animation setting on their device
function subscribe(update: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

/**
 * True when the visitor has turned animations off.
 * The server cannot know this, so the first drawing always says "false" and
 * matches the page that was sent. The real answer is used straight after.
 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
}
