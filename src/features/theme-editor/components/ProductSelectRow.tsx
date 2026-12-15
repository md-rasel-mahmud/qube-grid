"use client";

import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { formatCurrency } from "@/lib/theme-utils";
import { cn } from "@/lib/utils";
import type { Product } from "@/features/theme-editor/types/theme";

interface ProductSelectRowProps {
  product: Product;
  selected: boolean;
  onToggle: (productId: string) => void;
}

/**
 * Selectable product row inside the Featured Products customization tab.
 */
export function ProductSelectRow({
  product,
  selected,
  onToggle,
}: ProductSelectRowProps) {
  const { t, lang } = useTranslation();
  const checkboxId = `product-select-${product.id}`;
  const productName = t(`products.${product.id}.name`);
  const productCategory = t(`products.${product.id}.category`);

  return (
    <Label
      htmlFor={checkboxId}
      className={cn(
        "flex cursor-pointer items-center gap-2.5 rounded-lg border p-2 transition-colors",
        selected
          ? "border-primary/50 bg-accent/60"
          : "bg-background hover:bg-muted/50"
      )}
    >
      <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted/50 p-1">
        <img
          src={product.imageUrl}
          alt={productName}
          className="size-full object-contain"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium text-foreground">
          {productName}
        </p>
        <p className="text-[11px] font-normal text-muted-foreground">
          {productCategory} · {formatCurrency(product.price, lang)}
        </p>
      </div>

      <Checkbox
        id={checkboxId}
        checked={selected}
        onCheckedChange={() => onToggle(product.id)}
      />
    </Label>
  );
}
