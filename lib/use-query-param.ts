import { useCallback, useSyncExternalStore } from "react";

// Reads one value from the web address (for example "web" in /work?practice=web) inside the browser,
// and lets a filter change it without reloading the page. Because the page itself no longer depends on
// the address, the server can keep one saved copy of the page instead of rebuilding it for every visit.
const EVENT = "aso:query";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange); // Back / Forward buttons
  window.addEventListener(EVENT, onChange);      // our own filter clicks
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function useQueryParam(name: string, fallback: string): [string, (value: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get(name) ?? fallback,
    () => fallback, // what the saved (server) copy of the page shows
  );
  const set = useCallback((next: string) => {
    const url = new URL(window.location.href);
    if (next === fallback) url.searchParams.delete(name);
    else url.searchParams.set(name, next);
    window.history.pushState(null, "", url);
    window.dispatchEvent(new Event(EVENT));
  }, [name, fallback]);
  return [value, set];
}

// True for an ordinary left click (not "open in new tab" clicks), so filters can handle it themselves
export const isPlainClick = (e: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }) =>
  e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
