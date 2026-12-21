"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

/**
 * Small hooks the card guide shares. None of them animates anything: they only
 * decide *when* the stage changes, and the CSS decides *how*.
 */

/** A media query as React state. The server snapshot is `false`, so the first
 * paint is the phone layout and the desktop stage arrives on hydration. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (notify: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function useReducedMotion() {
  return useMedia("(prefers-reduced-motion: reduce)");
}

/**
 * Steps through `count` frames every `ms` while `enabled`. Returns to frame 0
 * whenever `resetKey` changes, so every chapter starts its story from the top.
 * `jump` moves to a frame by hand and restarts the timer from there.
 */
export function useCycle(count: number, ms: number, enabled: boolean, resetKey: string) {
  const [state, setState] = useState({ key: resetKey, index: 0, tick: 0 });
  const index = state.key === resetKey ? Math.min(state.index, Math.max(count - 1, 0)) : 0;
  const tick = state.key === resetKey ? state.tick : 0;

  useEffect(() => {
    if (!enabled || count < 2) return;
    const timer = window.setInterval(() => {
      setState((prev) => ({
        key: resetKey,
        index: ((prev.key === resetKey ? prev.index : 0) + 1) % count,
        tick: prev.key === resetKey ? prev.tick : 0,
      }));
    }, ms);
    return () => window.clearInterval(timer);
  }, [enabled, count, ms, resetKey, tick]);

  const jump = useCallback(
    (next: number) =>
      setState((prev) => ({
        key: resetKey,
        index: ((next % count) + count) % count,
        tick: (prev.key === resetKey ? prev.tick : 0) + 1,
      })),
    [count, resetKey],
  );

  return [index, jump] as const;
}

/**
 * The chapter whose body crosses the reading line, 40% down the viewport.
 * One band, not "anything visible", so exactly one chapter owns the stage.
 */
export function useActiveChapter(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  const key = ids.join("|");

  useEffect(() => {
    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

/** useState that survives a reload. Reads after mount, so SSR stays stable. */
export function useStoredState<T>(storageKey: string, initial: T) {
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      // Reading storage is an external sync, which is what effects are for.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      /* storage blocked: the state simply does not persist */
    }
  }, [storageKey]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(resolved));
        } catch {
          /* ignore */
        }
        return resolved;
      });
    },
    [storageKey],
  );

  return [value, update] as const;
}

/** Fires once when the element first scrolls into view. */
export function useInViewOnce<T extends Element>() {
  const [node, setNode] = useState<T | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!node || seen) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, seen]);

  return [setNode, seen] as const;
}
