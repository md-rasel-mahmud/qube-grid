"use client";

import React, { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { buildFeaturedProductsFields } from "@/features/theme-editor/schemas/editorFormSchemas";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import { MOCK_PRODUCTS } from "@/features/theme-editor/data/mockProducts";
import { formatNumber } from "@/lib/theme-utils";
import { toggleProductSelection } from "@/features/theme-editor/services/themeDomainService";
import type { FeaturedProductsSettings } from "@/features/theme-editor/types/theme";
import { DynamicFormRenderer } from "../DynamicFormRenderer";
import { EditableListSection } from "@/components/common/EditableListSection";
import { ProductSelectRow } from "../ProductSelectRow";

/**
 * Featured Products customization tab (visibility, heading, display count, product picker).
 */
export function FeaturedProductsTab() {
  const { t, lang } = useTranslation();
  const { theme, updateSection } = useThemeEditor();
  const { selectedProductIds, displayCount } = theme.featuredProducts;

  const fields = useMemo(
    () => buildFeaturedProductsFields(t, MOCK_PRODUCTS.length),
    [t]
  );

  const selectedIdSet = useMemo(
    () => new Set(selectedProductIds),
    [selectedProductIds]
  );

  return (
    <div className="flex flex-col gap-5">
      <DynamicFormRenderer
        fields={fields}
        values={
          theme.featuredProducts as FeaturedProductsSettings &
            Record<string, unknown>
        }
        onChange={(key, value) =>
          updateSection("featuredProducts", { [key]: value })
        }
      />

      <Separator />

      <EditableListSection
        title={t("fields.featuredProducts.selectProducts", {
          selected: formatNumber(selectedProductIds.length, lang),
          total: formatNumber(MOCK_PRODUCTS.length, lang),
        })}
        description={t("fields.featuredProducts.showingCount", {
          count: formatNumber(
            Math.min(displayCount, selectedProductIds.length),
            lang
          ),
        })}
        action={
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() =>
                updateSection("featuredProducts", {
                  selectedProductIds: MOCK_PRODUCTS.map((p) => p.id),
                })
              }
            >
              {t("fields.featuredProducts.selectAll")}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() =>
                updateSection("featuredProducts", { selectedProductIds: [] })
              }
            >
              {t("fields.featuredProducts.clearAll")}
            </Button>
          </div>
        }
      >
        {MOCK_PRODUCTS.map((product) => (
          <ProductSelectRow
            key={product.id}
            product={product}
            selected={selectedIdSet.has(product.id)}
            onToggle={(productId) =>
              updateSection("featuredProducts", {
                selectedProductIds: toggleProductSelection(
                  selectedProductIds,
                  productId
                ),
              })
            }
          />
        ))}
      </EditableListSection>
    </div>
  );
}
