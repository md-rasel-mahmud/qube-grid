"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import type { CarouselApi } from "@/components/ui/carousel";

export interface UseStoryCarouselOptions {
  /** Autoplay duration per slide in milliseconds (default: 4500) */
  durationMs?: number;
  /** Whether progress tracking is active (default: true) */
  enabled?: boolean;
}

/**
 * Reusable hook bridging shadcn/Embla Carousel + embla-carousel-autoplay
 * with a live 0–100 story progress percentage synced via autoplay.timeUntilNext().
 */
export function useStoryCarousel({
  durationMs = 4500,
  enabled = true,
}: UseStoryCarouselOptions = {}) {
  const [api, setApi] = useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const autoplayPlugin = useRef(
    Autoplay({
      delay: durationMs,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  // Sync activeIndex with Embla Carousel selection events
  useEffect(() => {
    if (!api) return;
    const syncSelection = () => {
      setActiveIndex(api.selectedScrollSnap());
      setProgress(0);
    };
    syncSelection();
    api.on("select", syncSelection);
    api.on("reInit", syncSelection);
    return () => {
      api.off("select", syncSelection);
      api.off("reInit", syncSelection);
    };
  }, [api]);

  // Poll embla-carousel-autoplay's remaining time for smooth story progress fill
  useEffect(() => {
    if (!api || !enabled) return;

    let rafId = 0;

    const tick = () => {
      const autoplay = api.plugins()?.autoplay;
      if (autoplay && typeof autoplay.timeUntilNext === "function") {
        const remaining = autoplay.timeUntilNext();
        if (remaining !== null) {
          const elapsed = Math.max(0, durationMs - remaining);
          setProgress(Math.min(100, (elapsed / durationMs) * 100));
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [api, durationMs, enabled]);

  const goTo = useCallback(
    (index: number) => {
      if (!api) return;
      api.scrollTo(index);
      api.plugins()?.autoplay?.reset();
      setProgress(0);
    },
    [api]
  );

  return {
    setApi,
    autoplayPlugin: autoplayPlugin.current,
    activeIndex,
    progress,
    goTo,
  };
}
