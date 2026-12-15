"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface TooltipIconButtonProps {
  tooltip: string;
  ariaLabel: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: React.ComponentProps<typeof Button>["variant"];
  size?: React.ComponentProps<typeof Button>["size"];
  className?: string;
  children: React.ReactNode;
}

/**
 * Reusable icon button paired with a shadcn Tooltip, eliminating repetitive
 * Tooltip/TooltipTrigger/Button boilerplate across toolbars and rows.
 */
export function TooltipIconButton({
  tooltip,
  ariaLabel,
  onClick,
  disabled,
  variant = "outline",
  size = "icon-sm",
  className,
  children,
}: TooltipIconButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant={variant}
            size={size}
            onClick={onClick}
            disabled={disabled}
            aria-label={ariaLabel}
            className={className}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}
