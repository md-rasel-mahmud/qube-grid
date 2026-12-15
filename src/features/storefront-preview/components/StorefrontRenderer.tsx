"use client";

import React, { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { buildStorefrontCssVars } from "@/features/theme-editor/services/themeDomainService";
import { StoreFeaturedProducts } from "./sections/StoreFeaturedProducts";
import { StoreFooter } from "./sections/StoreFooter";
import { StoreHeader } from "./sections/StoreHeader";
import { StoreHero } from "./sections/StoreHero";

/**
 * Renders the live storefront preview inside a scoped CSS variable container
 * with dynamic section ordering and automatic mobile viewport adaptation.
 */
export function StorefrontRenderer() {
  const { t } = useTranslation();
  const { theme, previewMode, setActiveTab } = useThemeEditor();
  const isSmallScreen = useMediaQuery("(max-width: 767px)");
  const isMobile = previewMode === "mobile" || isSmallScreen;

  const cssVars = useMemo(
    () => buildStorefrontCssVars(theme.general),
    [theme.general]
  );

  return (
    <div
      style={cssVars}
      className="flex min-h-full flex-col bg-background text-foreground"
    >
      <StoreHeader
        storeName={theme.general.storeName}
        header={theme.header}
        isMobile={isMobile}
        onSelectSection={() => setActiveTab("header")}
      />

      <main className="flex-1">
        <AnimatePresence initial={false}>
          {theme.sectionOrder.map((sectionId) => {
            if (sectionId === "hero" && !theme.hero.enabled) return null;
            if (
              sectionId === "featuredProducts" &&
              !theme.featuredProducts.enabled
            ) {
              return null;
            }

            return (
              <motion.div
                key={sectionId}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {sectionId === "hero" ? (
                  <StoreHero
                    hero={theme.hero}
                    isMobile={isMobile}
                    onSelectSection={() => setActiveTab("hero")}
                  />
                ) : (
                  <StoreFeaturedProducts
                    featured={theme.featuredProducts}
                    isMobile={isMobile}
                    onSelectSection={() => setActiveTab("featuredProducts")}
                  />
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {!theme.hero.enabled && !theme.featuredProducts.enabled && (
          <Empty className="py-24">
            <EmptyHeader>
              <EmptyTitle>{t("preview.allSectionsHiddenTitle")}</EmptyTitle>
              <EmptyDescription>
                {t("preview.allSectionsHiddenDesc")}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </main>

      <StoreFooter
        storeName={theme.general.storeName}
        logoUrl={theme.header.logoUrl}
        footer={theme.footer}
        isMobile={isMobile}
        onSelectSection={() => setActiveTab("footer")}
      />
    </div>
  );
}
