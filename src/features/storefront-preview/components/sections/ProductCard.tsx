"use client";

import React from "react";
import { ShoppingBagIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { formatCurrency } from "@/lib/theme-utils";
import type { Product } from "@/features/theme-editor/types/theme";

interface ProductCardProps {
  product: Product;
}

/**
 * Storefront product card using shadcn Card with a floating top-right badge,
 * localized BDT pricing, and a full-width primary action button.
 */
export const ProductCard = React.memo(function ProductCard({
  product,
}: ProductCardProps) {
  const { t, lang } = useTranslation();
  const name = t(`products.${product.id}.name`);
  const badge = t(`products.${product.id}.badge`);
  const description = t(`products.${product.id}.description`);

  return (
    <Card className="relative mx-auto flex w-full max-w-sm flex-col overflow-hidden pt-0">
      {/* Product image with floating top-right badge */}
      <div className="relative aspect-video w-full overflow-hidden bg-muted/40 p-3">
        <Badge
          variant="secondary"
          className="absolute right-2.5 top-2.5 z-10 shadow-xs"
        >
          {badge}
        </Badge>
        <img
          src={product.imageUrl}
          alt={name}
          className="size-full object-contain"
        />
      </div>

      {/* Full-width product details */}
      <CardHeader className="flex-1">
        <CardTitle className="leading-snug">{name}</CardTitle>
        <div className="flex items-baseline gap-2 pt-0.5">
          <span
            style={{ color: "var(--store-primary)" }}
            className="text-base font-bold"
          >
            {formatCurrency(product.price, lang)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatCurrency(product.originalPrice, lang)}
            </span>
          )}
        </div>
        <CardDescription className="line-clamp-2">
          {description}
        </CardDescription>
      </CardHeader>

      <CardFooter>
        <Button
          type="button"
          className="w-full"
          onClick={(e) => e.stopPropagation()}
          style={{
            backgroundColor: "var(--store-primary)",
            color: "var(--store-primary-fg)",
          }}
        >
          <ShoppingBagIcon data-icon="inline-start" />
          {t("preview.addToBag")}
        </Button>
      </CardFooter>
    </Card>
  );
});
