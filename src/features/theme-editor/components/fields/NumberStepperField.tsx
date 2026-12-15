"use client";

import React from "react";
import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface NumberStepperFieldProps {
  id: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
}

/**
 * Bounded numeric control combining minus/plus stepper buttons with a shadcn Slider.
 */
export function NumberStepperField({
  id,
  label,
  value,
  min = 1,
  max = 8,
  step = 1,
  onChange,
}: NumberStepperFieldProps) {
  return (
    <div className="flex items-center gap-2.5">
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - step))}
        aria-label={`Decrease ${label}`}
      >
        <MinusIcon />
      </Button>

      <Slider
        id={id}
        min={min}
        max={max}
        step={step}
        value={value}
        onValueChange={(next) => {
          const numeric = Array.isArray(next) ? next[0] : next;
          onChange(numeric);
        }}
        className="flex-1"
      />

      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + step))}
        aria-label={`Increase ${label}`}
      >
        <PlusIcon />
      </Button>
    </div>
  );
}
