"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Manages horizontal scroll overflow state and smooth directional scrolling
 * for horizontally scrollable containers (such as mobile tab bars).
 */
export function useHorizontalScroll(stepPx = 120) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const syncScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    syncScrollState();
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(syncScrollState);
    observer.observe(el);
    return () => observer.disconnect();
  }, [syncScrollState]);

  const scrollByDirection = useCallback(
    (direction: "left" | "right") => {
      scrollRef.current?.scrollBy({
        left: direction === "left" ? -stepPx : stepPx,
        behavior: "smooth",
      });
    },
    [stepPx]
  );

  return {
    scrollRef,
    canScrollLeft,
    canScrollRight,
    syncScrollState,
    scrollByDirection,
  };
}
