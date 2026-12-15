"use client";

import React from "react";
import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import { PREVIEW_MOBILE_WIDTH } from "@/features/theme-editor/data/editorPresets";
import { getStorePreviewUrl } from "@/lib/theme-utils";
import { cn } from "@/lib/utils";
import { PreviewBrowserChrome } from "./PreviewBrowserChrome";
import { StorefrontRenderer } from "./StorefrontRenderer";

/**
 * Animated preview stage that smoothly transitions between Desktop (100%)
 * and Mobile (390px) device frames with a simulated browser URL bar.
 */
export function LivePreviewStage() {
  const { t } = useTranslation();
  const { theme, previewMode } = useThemeEditor();
  const isMobile = previewMode === "mobile";
  const storeUrl = getStorePreviewUrl(theme.general.storeName);

  return (
    <section
      aria-label={t("preview.stageLabel")}
      className="canvas-grid flex h-full flex-1 flex-col overflow-hidden p-2 sm:p-4 lg:p-6"
    >
      <div className="flex h-full w-full items-start justify-center overflow-hidden">
        <motion.div
          layout
          animate={{
            width: isMobile ? PREVIEW_MOBILE_WIDTH : "100%",
            borderRadius: isMobile ? 28 : 12,
          }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 28,
          }}
          className={cn(
            "flex h-full max-w-full flex-col overflow-hidden border bg-background shadow-xl",
            isMobile
              ? "border-[6px] border-foreground shadow-2xl"
              : "border-border"
          )}
        >
          <PreviewBrowserChrome isMobile={isMobile} storeUrl={storeUrl} />

          <ScrollArea className="min-h-0 flex-1 bg-background">
            <StorefrontRenderer />
          </ScrollArea>
        </motion.div>
      </div>
    </section>
  );
}
