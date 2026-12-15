"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { StoryProgressBar } from "@/components/common/StoryProgressBar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { HERO_AUTOPLAY_DELAY_MS } from "@/features/theme-editor/data/editorPresets";
import { useStoryCarousel } from "@/features/storefront-preview/hooks/useStoryCarousel";
import { cn } from "@/lib/utils";
import { buildHeroSlides } from "@/features/theme-editor/services/themeDomainService";
import type { HeroSettings } from "@/features/theme-editor/types/theme";
import { StoreHeroSlideContent } from "./StoreHeroSlideContent";

interface StoreHeroProps {
  hero: HeroSettings;
  isMobile: boolean;
  onSelectSection: () => void;
}

/**
 * Storefront Hero section powered by shadcn Carousel (embla-carousel-react)
 * + embla-carousel-autoplay with a flush, full-width story progress bar
 * along the top border of the hero card.
 */
export function StoreHero({
  hero,
  isMobile,
  onSelectSection,
}: StoreHeroProps) {
  const { t } = useTranslation();

  const slides = useMemo(() => buildHeroSlides(hero, t), [hero, t]);

  const { setApi, autoplayPlugin, activeIndex, progress, goTo } =
    useStoryCarousel({
      durationMs: HERO_AUTOPLAY_DELAY_MS,
      enabled: hero.enabled,
    });

  // Jump to slide 0 whenever the user edits Hero fields in the editor
  const prevHeroKeyRef = useRef(
    `${hero.heading}|${hero.subheading}|${hero.backgroundImageUrl}|${hero.buttonText}`
  );
  useEffect(() => {
    const nextKey = `${hero.heading}|${hero.subheading}|${hero.backgroundImageUrl}|${hero.buttonText}`;
    if (prevHeroKeyRef.current !== nextKey) {
      prevHeroKeyRef.current = nextKey;
      goTo(0);
    }
  }, [
    goTo,
    hero.heading,
    hero.subheading,
    hero.backgroundImageUrl,
    hero.buttonText,
  ]);

  if (!hero.enabled) return null;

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
            opts={{ loop: true }}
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
