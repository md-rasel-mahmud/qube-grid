"use client";

import React from "react";
import { LockIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PinnedSectionRowProps {
  label: string;
  badgeText: string;
  onSelect: () => void;
}

/**
 * Reusable non-draggable pinned anchor row (Header / Footer) in SectionReorderPanel.
 */
export function PinnedSectionRow({
  label,
  badgeText,
  onSelect,
}: PinnedSectionRowProps) {
  return (
    <div className="flex items-center justify-between rounded-md border border-dashed bg-muted/50 px-1.5 py-1">
      <Button
        type="button"
        variant="ghost"
        size="xs"
        onClick={onSelect}
        className="justify-start px-1.5 text-muted-foreground hover:text-foreground"
      >
        <LockIcon data-icon="inline-start" />
        {label}
      </Button>
      <Badge variant="outline" className="text-[10px]">
        {badgeText}
      </Badge>
    </div>
  );
}
