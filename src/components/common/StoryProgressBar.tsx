"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface StoryProgressBarProps {
  count: number;
  activeIndex: number;
  progress: number;
  labels?: string[];
  ariaLabel?: string;
  onSelect: (index: number) => void;
  className?: string;
}

/**
 * Full-width segmented story progress bar rendered flush along the top border
 * of a hero card or banner. Clicking any segment jumps directly to that slide.
 */
export function StoryProgressBar({
  count,
  activeIndex,
  progress,
  labels,
  ariaLabel,
  onSelect,
  className,
}: StoryProgressBarProps) {
  return (
    <div
      className={cn("grid w-full gap-1", className)}
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      aria-label={ariaLabel}
    >
      {Array.from({ length: count }).map((_, idx) => {
        const fillPercent =
          idx < activeIndex ? 100 : idx === activeIndex ? progress : 0;

        return (
          <Button
            key={idx}
            type="button"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(idx);
            }}
            aria-label={labels?.[idx] ?? `Slide ${idx + 1}`}
            className="relative h-[3px] w-full overflow-hidden rounded-none border-0 bg-foreground/12 p-0 hover:bg-foreground/20"
          >
            <span
              className="absolute inset-y-0 left-0"
              style={{
                width: `${fillPercent}%`,
                backgroundColor: "var(--store-primary)",
              }}
            />
          </Button>
        );
      })}
    </div>
  );
}
