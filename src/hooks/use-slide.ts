import { useCallback, useSyncExternalStore } from "react";

const SLIDE_CHANGE = "recap:slidechange";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(SLIDE_CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(SLIDE_CHANGE, onChange);
  };
}

function getSearch() {
  return window.location.search;
}

/**
 * The current slide lives in the URL (?slide=3, 1-based) so a slide can be
 * linked to directly and navigation resets it.
 */
export function useSlide(total: number): [number, (index: number) => void] {
  const search = useSyncExternalStore(subscribe, getSearch);
  const requested = Number(new URLSearchParams(search).get("slide"));
  const index =
    Number.isInteger(requested) && requested >= 1 && requested <= total ? requested - 1 : 0;

  const goTo = useCallback((next: number) => {
    const url = new URL(window.location.href);
    if (next <= 0) url.searchParams.delete("slide");
    else url.searchParams.set("slide", String(next + 1));
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(SLIDE_CHANGE));
  }, []);

  return [index, goTo];
}
