"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { EyeIcon, EyeOffIcon, GripVerticalIcon } from "lucide-react";
import { TooltipIconButton } from "@/components/common/TooltipIconButton";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ReorderableSectionId } from "@/features/theme-editor/types/theme";

interface SortableSectionRowProps {
  id: ReorderableSectionId;
  label: string;
  enabled: boolean;
  isActive: boolean;
  hideLabel: string;
  showLabel: string;
  onSelect: () => void;
  onToggleVisibility: () => void;
}

/**
 * Draggable section row inside SectionReorderPanel with quick-jump selection
 * and inline visibility toggle.
 */
export function SortableSectionRow({
  id,
  label,
  enabled,
  isActive,
  hideLabel,
  showLabel,
  onSelect,
  onToggleVisibility,
}: SortableSectionRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const visibilityLabel = enabled ? hideLabel : showLabel;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "flex items-center justify-between gap-1 rounded-md border px-1.5 py-1 text-xs transition-colors",
        isDragging
          ? "z-10 border-primary bg-accent shadow-sm"
          : isActive
            ? "border-primary/40 bg-accent/60 text-accent-foreground"
            : "bg-background text-foreground hover:bg-muted/40"
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-0.5">
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          {...attributes}
          {...listeners}
          aria-label={label}
          className="cursor-grab touch-none text-muted-foreground active:cursor-grabbing"
        >
          <GripVerticalIcon />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={onSelect}
          className={cn(
            "min-w-0 flex-1 justify-start px-1.5 font-medium",
            !enabled && "text-muted-foreground line-through"
          )}
        >
          <span className="truncate">{label}</span>
        </Button>
      </div>

      <TooltipIconButton
        tooltip={visibilityLabel}
        ariaLabel={visibilityLabel}
        variant="ghost"
        size="icon-xs"
        onClick={onToggleVisibility}
      >
        {enabled ? (
          <EyeIcon />
        ) : (
          <EyeOffIcon className="text-muted-foreground" />
        )}
      </TooltipIconButton>
    </div>
  );
}
