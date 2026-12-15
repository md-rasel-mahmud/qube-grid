"use client";

import React, { useEffect } from "react";
import { StoryProgressBar } from "@/components/common/StoryProgressBar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useStoryCarousel } from "@/features/storefront-preview/hooks/useStoryCarousel";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import { HERO_AUTOPLAY_DELAY_MS } from "@/features/theme-editor/data/editorPresets";
import type { HeroSettings } from "@/features/theme-editor/types/theme";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { cn } from "@/lib/utils";
import { StoreHeroSlideContent } from "./StoreHeroSlideContent";

interface StoreHeroProps {
  hero: HeroSettings;
  isMobile: boolean;
  onSelectSection: () => void;
}

/**
 * Storefront Hero section powered by shadcn Carousel (embla-carousel-react)
 * + embla-carousel-autoplay. Renders all editable hero.slides and stays synced
 * with the selected slide index in HeroTab.
 */
export function StoreHero({
  hero,
  isMobile,
  onSelectSection,
}: StoreHeroProps) {
  const { t } = useTranslation();
  const { activeHeroSlideIndex } = useThemeEditor();
  const slides = hero.slides;

  const { setApi, autoplayPlugin, activeIndex, progress, goTo } =
    useStoryCarousel({
      durationMs: HERO_AUTOPLAY_DELAY_MS,
      enabled: hero.enabled && slides.length > 1,
    });

  // Jump live preview carousel to the slide selected in HeroTab
  useEffect(() => {
    if (activeHeroSlideIndex < slides.length) {
      goTo(activeHeroSlideIndex);
    }
  }, [activeHeroSlideIndex, slides.length, goTo]);

  if (!hero.enabled || slides.length === 0) return null;

  return (
    <section
      onClick={onSelectSection}
      className={cn(
        "group relative cursor-pointer bg-muted/30 transition-shadow hover:ring-2 hover:ring-inset hover:ring-primary/30",
        isMobile ? "px-3.5 py-3" : "px-8 py-4"
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-xl border bg-background">
          <StoryProgressBar
            count={slides.length}
            activeIndex={activeIndex}
            progress={progress}
            labels={slides.map((s) => s.title)}
            ariaLabel={t("preview.storyIndicator")}
            onSelect={goTo}
            className="absolute inset-x-0 top-0 z-10"
          />

          <Carousel
            setApi={setApi}
            opts={{ loop: slides.length > 1 }}
            plugins={[autoplayPlugin]}
            className="w-full"
          >
            <CarouselContent>
              {slides.map((slide) => (
                <CarouselItem key={slide.id}>
                  <StoreHeroSlideContent slide={slide} isMobile={isMobile} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
