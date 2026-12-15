"use client";

import React from "react";
import { PencilIcon, XIcon } from "lucide-react";
import { TooltipIconButton } from "@/components/common/TooltipIconButton";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { Product } from "@/features/theme-editor/types/theme";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { formatCurrency } from "@/lib/theme-utils";
import { cn } from "@/lib/utils";

interface ProductSelectRowProps {
  product: Product;
  selected: boolean;
  isEditing: boolean;
  onToggle: (productId: string) => void;
  onToggleEdit: (productId: string) => void;
}

/**
 * Selectable product row inside FeaturedProductsTab with a quick inline edit toggle.
 */
export function ProductSelectRow({
  product,
  selected,
  isEditing,
  onToggle,
  onToggleEdit,
}: ProductSelectRowProps) {
  const { t, lang } = useTranslation();
  const checkboxId = `product-select-${product.id}`;

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg border p-2 transition-colors",
        isEditing
          ? "border-primary bg-accent/70"
          : selected
            ? "border-primary/40 bg-accent/40"
            : "bg-background hover:bg-muted/50"
      )}
    >
      <Label
        htmlFor={checkboxId}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5"
      >
        <Checkbox
          id={checkboxId}
          checked={selected}
          onCheckedChange={() => onToggle(product.id)}
        />

        <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted/50 p-1">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="size-full object-contain"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium text-foreground">
            {product.name}
          </p>
          <p className="text-[11px] font-normal text-muted-foreground">
            {product.category} · {formatCurrency(product.price, lang)}
          </p>
        </div>
      </Label>

      <TooltipIconButton
        tooltip={
          isEditing
            ? t("fields.featuredProducts.doneEditing")
            : t("fields.featuredProducts.editProduct")
        }
        ariaLabel={
          isEditing
            ? t("fields.featuredProducts.doneEditing")
            : t("fields.featuredProducts.editProduct")
        }
        variant={isEditing ? "secondary" : "ghost"}
        size="icon-xs"
        onClick={() => onToggleEdit(product.id)}
      >
        {isEditing ? <XIcon /> : <PencilIcon />}
      </TooltipIconButton>
    </div>
  );
}
