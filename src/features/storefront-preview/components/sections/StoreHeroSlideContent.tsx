"use client";

import React from "react";
import { ArrowRightIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { formatCurrency } from "@/lib/theme-utils";
import { cn } from "@/lib/utils";
import type { HeroSlide } from "@/features/theme-editor/types/theme";

interface StoreHeroSlideContentProps {
  slide: HeroSlide;
  isMobile: boolean;
}

/**
 * Two-column split hero slide (product copy + price + CTA on the left,
 * product showcase image on the right; stacked cleanly on mobile).
 */
export const StoreHeroSlideContent = React.memo(function StoreHeroSlideContent({
  slide,
  isMobile,
}: StoreHeroSlideContentProps) {
  const { lang } = useTranslation();

  return (
    <div
      className={cn(
        "grid items-center gap-6",
        isMobile ? "grid-cols-1 p-5" : "grid-cols-2 gap-10 px-10 py-10"
      )}
    >
      {/* Left: Product Copy & CTA */}
      <div
        className={cn(
          "flex flex-col items-start gap-3",
          isMobile && "order-2"
        )}
      >
        <Badge variant="secondary">{slide.timeLabel}</Badge>

        <h1
          style={{ color: "var(--store-primary)" }}
          className={cn(
            "font-bold leading-tight tracking-tight",
            isMobile ? "text-2xl" : "text-4xl"
          )}
        >
          {slide.title}
        </h1>

        <p
          className={cn(
            "leading-relaxed text-muted-foreground",
            isMobile ? "text-xs" : "text-sm"
          )}
        >
          {slide.subheading}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <span
            style={{ color: "var(--store-primary)" }}
            className="text-2xl font-bold"
          >
            {formatCurrency(slide.price, lang)}
          </span>

          <Button
            size="default"
            nativeButton={false}
            render={
              <a href={slide.buttonUrl} onClick={(e) => e.preventDefault()} />
            }
            style={{
              backgroundColor: "var(--store-primary)",
              color: "var(--store-primary-fg)",
            }}
          >
            {slide.buttonText}
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>

      {/* Right: Product Showcase Image */}
      <div
        className={cn(
          "flex items-center justify-center rounded-lg bg-muted/40 p-6",
          isMobile ? "order-1 h-52" : "h-72"
        )}
      >
        <img
          src={slide.imageUrl}
          alt={slide.title}
          className="max-h-full w-auto object-contain drop-shadow-sm"
        />
      </div>
    </div>
  );
});
