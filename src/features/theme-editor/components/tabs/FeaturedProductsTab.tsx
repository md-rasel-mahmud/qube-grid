"use client";

import React, { useMemo, useState } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { EditableListSection } from "@/components/common/EditableListSection";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import {
  buildFeaturedProductsFields,
  buildProductFields,
} from "@/features/theme-editor/schemas/editorFormSchemas";
import {
  addProductItem,
  removeProductItem,
  toggleProductSelection,
  updateProductItem,
} from "@/features/theme-editor/services/themeDomainService";
import type {
  FeaturedProductsSettings,
  Product,
} from "@/features/theme-editor/types/theme";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { formatNumber } from "@/lib/theme-utils";
import { DynamicFormRenderer } from "../DynamicFormRenderer";
import { ProductSelectRow } from "../ProductSelectRow";

/**
 * Featured Products customization tab supporting section settings, product selection,
 * adding/removing catalog items, and inline editing of every product's contents.
 */
export function FeaturedProductsTab() {
  const { t, lang } = useTranslation();
  const { theme, updateSection } = useThemeEditor();
  const { selectedProductIds, displayCount, products } = theme.featuredProducts;
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  const sectionFields = useMemo(
    () => buildFeaturedProductsFields(t, Math.max(1, products.length)),
    [t, products.length]
  );

  const productFields = useMemo(() => buildProductFields(t), [t]);

  const selectedIdSet = useMemo(
    () => new Set(selectedProductIds),
    [selectedProductIds]
  );

  const handleAddProduct = () => {
    const { products: nextProducts, created } = addProductItem(products, {
      name: t("fields.featuredProducts.newProductName"),
      category: t("fields.featuredProducts.newProductCategory"),
      badge: t("fields.featuredProducts.newProductBadge"),
      description: t("fields.featuredProducts.newProductDescription"),
    });
    updateSection("featuredProducts", {
      products: nextProducts,
      selectedProductIds: [...selectedProductIds, created.id],
    });
    setEditingProductId(created.id);
  };

  const handleRemoveProduct = (productId: string) => {
    const nextProducts = removeProductItem(products, productId);
    const nextSelected = selectedProductIds.filter((id) => id !== productId);
    updateSection("featuredProducts", {
      products: nextProducts,
      selectedProductIds: nextSelected,
      displayCount: Math.min(displayCount, Math.max(1, nextProducts.length)),
    });
    if (editingProductId === productId) {
      setEditingProductId(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <DynamicFormRenderer
        fields={sectionFields}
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
          total: formatNumber(products.length, lang),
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
              variant="outline"
              size="xs"
              onClick={handleAddProduct}
            >
              <PlusIcon data-icon="inline-start" />
              {t("fields.featuredProducts.addProduct")}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() =>
                updateSection("featuredProducts", {
                  selectedProductIds: products.map((p) => p.id),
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
        {products.map((product) => {
          const isEditing = editingProductId === product.id;

          return (
            <div key={product.id} className="flex flex-col gap-2">
              <ProductSelectRow
                product={product}
                selected={selectedIdSet.has(product.id)}
                isEditing={isEditing}
                onToggle={(productId) =>
                  updateSection("featuredProducts", {
                    selectedProductIds: toggleProductSelection(
                      selectedProductIds,
                      productId
                    ),
                  })
                }
                onToggleEdit={(productId) =>
                  setEditingProductId((curr) =>
                    curr === productId ? null : productId
                  )
                }
              />

              {isEditing ? (
                <div className="flex flex-col gap-4 rounded-lg border bg-muted/30 p-3">
                  <DynamicFormRenderer
                    fields={productFields}
                    values={product as Product & Record<string, unknown>}
                    onChange={(key, value) => {
                      const nextValue =
                        key === "originalPrice" && Number(value) <= 0
                          ? undefined
                          : value;
                      updateSection("featuredProducts", {
                        products: updateProductItem(products, product.id, {
                          [key]: nextValue,
                        }),
                      });
                    }}
                  />

                  <div className="flex items-center justify-between gap-2 border-t pt-3">
                    <Button
                      type="button"
                      variant="destructive"
                      size="xs"
                      disabled={products.length <= 1}
                      onClick={() => handleRemoveProduct(product.id)}
                    >
                      <Trash2Icon data-icon="inline-start" />
                      {t("fields.featuredProducts.removeProduct")}
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="xs"
                      onClick={() => setEditingProductId(null)}
                    >
                      {t("fields.featuredProducts.doneEditing")}
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </EditableListSection>
    </div>
  );
}
