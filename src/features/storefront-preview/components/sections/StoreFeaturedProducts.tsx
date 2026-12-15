"use client";

import React, { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { MOCK_PRODUCTS } from "@/features/theme-editor/data/mockProducts";
import { formatNumber } from "@/lib/theme-utils";
import { cn } from "@/lib/utils";
import { getVisibleFeaturedProducts } from "@/features/theme-editor/services/themeDomainService";
import type { FeaturedProductsSettings } from "@/features/theme-editor/types/theme";
import { ProductCard } from "./ProductCard";

interface StoreFeaturedProductsProps {
  featured: FeaturedProductsSettings;
  isMobile: boolean;
  onSelectSection: () => void;
}

/**
 * Responsive storefront featured products grid that adapts column count
 * to both preview viewport mode (Desktop/Mobile) and selected item count.
 */
export function StoreFeaturedProducts({
  featured,
  isMobile,
  onSelectSection,
}: StoreFeaturedProductsProps) {
  const { t, lang } = useTranslation();

  const selectedProducts = useMemo(
    () =>
      getVisibleFeaturedProducts(
        MOCK_PRODUCTS,
        featured.selectedProductIds,
        featured.displayCount
      ),
    [featured.selectedProductIds, featured.displayCount]
  );

  if (!featured.enabled) return null;

  return (
    <section
      id="featured-products"
      onClick={onSelectSection}
      className={cn(
        "group relative cursor-pointer border-t bg-background transition-shadow hover:ring-2 hover:ring-inset hover:ring-primary/30",
        isMobile ? "px-4 py-8" : "px-8 py-14"
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div
          className={cn(
            "mb-8 flex items-end justify-between gap-4 border-b pb-5",
            isMobile && "mb-6 flex-col items-start gap-1.5"
          )}
        >
          <div className="flex flex-col gap-1">
            <h2
              style={{ color: "var(--store-primary)" }}
              className={cn(
                "font-bold tracking-tight transition-colors",
                isMobile ? "text-xl" : "text-3xl"
              )}
            >
              {featured.heading}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t("preview.featuredSubtitle")}
            </p>
          </div>
          <Badge variant="secondary">
            {t("preview.totalItems", {
              count: formatNumber(selectedProducts.length, lang),
            })}
          </Badge>
        </div>

        {selectedProducts.length === 0 ? (
          <Empty className="border py-12">
            <EmptyHeader>
              <EmptyTitle>{t("preview.noProductsTitle")}</EmptyTitle>
              <EmptyDescription>{t("preview.noProductsDesc")}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div
            className={cn(
              "grid gap-5",
              isMobile
                ? "grid-cols-1"
                : selectedProducts.length === 1
                  ? "max-w-sm grid-cols-1"
                  : selectedProducts.length === 2
                    ? "grid-cols-2"
                    : selectedProducts.length === 3
                      ? "grid-cols-3"
                      : "grid-cols-2 xl:grid-cols-4"
            )}
          >
            {selectedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
