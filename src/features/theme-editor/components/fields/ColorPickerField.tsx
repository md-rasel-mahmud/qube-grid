"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface ColorPickerFieldProps {
  id: string;
  label: string;
  value: string;
  presets?: string[];
  onChange: (value: string) => void;
}

/**
 * Combined native color picker, hex text input, and quick-select swatch palette.
 */
export function ColorPickerField({
  id,
  label,
  value,
  presets,
  onChange,
}: ColorPickerFieldProps) {
  const safeHex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#be123c";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <div className="relative size-9 shrink-0 overflow-hidden rounded-md border">
          <input
            id={id}
            type="color"
            value={safeHex}
            onChange={(e) => onChange(e.target.value)}
            className="absolute -inset-2 size-14 cursor-pointer border-0 bg-transparent p-0"
          />
        </div>
        <Input
          type="text"
          aria-label={`${label} hex`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#be123c"
          className="font-mono uppercase"
        />
      </div>

      {presets && presets.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {presets.map((swatch) => {
            const active = value.toLowerCase() === swatch.toLowerCase();
            return (
              <Button
                key={swatch}
                type="button"
                variant="outline"
                size="icon-xs"
                onClick={() => onChange(swatch)}
                title={swatch}
                aria-label={swatch}
                style={{ backgroundColor: swatch }}
                className={cn(
                  "size-5 rounded-full p-0 transition-transform hover:scale-110",
                  active
                    ? "border-foreground ring-2 ring-primary ring-offset-1"
                    : "border-black/15"
                )}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
