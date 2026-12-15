"use client";

import React, { useCallback, useState } from "react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { LivePreviewStage } from "@/features/storefront-preview/components/LivePreviewStage";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { CustomizationSidebar } from "./CustomizationSidebar";
import { TopToolbar } from "./TopToolbar";

type ConfirmActionKind = "discard" | "reset" | null;

/**
 * Split-screen customization workspace coordinating the top toolbar,
 * collapsible desktop sidebar, mobile sidebar Sheet, live preview stage,
 * and reusable confirmation dialog.
 */
export function DashboardWorkspace() {
  const { t } = useTranslation();
  const { discardChanges, resetToDefault } = useThemeEditor();
  const [confirmKind, setConfirmKind] = useState<ConfirmActionKind>(null);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const handleToggleDesktopSidebar = useCallback(() => {
    setDesktopSidebarOpen((prev) => !prev);
  }, []);

  const handleOpenMobileSidebar = useCallback(() => {
    setMobileSidebarOpen(true);
  }, []);

  const handleConfirm = useCallback(() => {
    if (confirmKind === "discard") {
      discardChanges();
    } else if (confirmKind === "reset") {
      resetToDefault();
    }
    setConfirmKind(null);
  }, [confirmKind, discardChanges, resetToDefault]);

  const dialogConfig =
    confirmKind === "discard"
      ? {
          title: t("dialogs.discardTitle"),
          description: t("dialogs.discardDesc"),
          confirmLabel: t("dialogs.discardConfirm"),
        }
      : {
          title: t("dialogs.resetTitle"),
          description: t("dialogs.resetDesc"),
          confirmLabel: t("dialogs.resetConfirm"),
        };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-muted/40">
      <TopToolbar
        desktopSidebarOpen={desktopSidebarOpen}
        onToggleDesktopSidebar={handleToggleDesktopSidebar}
        onOpenMobileSidebar={handleOpenMobileSidebar}
        onRequestDiscard={() => setConfirmKind("discard")}
        onRequestReset={() => setConfirmKind("reset")}
      />

      {/* Desktop persistent collapsible sidebar + full-bleed live preview */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {desktopSidebarOpen ? (
          <div className="hidden h-full lg:flex">
            <CustomizationSidebar />
          </div>
        ) : null}

        <div className="flex h-full flex-1 overflow-hidden">
          <LivePreviewStage />
        </div>
      </div>

      {/* Mobile slide-over customization sidebar drawer */}
      <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
        <SheetContent
          side="left"
          className="flex w-[92vw] max-w-[420px] flex-col gap-0 p-0 lg:hidden"
        >
          <SheetHeader className="border-b px-4 py-3">
            <SheetTitle>{t("toolbar.editSidebarTitle")}</SheetTitle>
            <SheetDescription>{t("toolbar.editSidebarDesc")}</SheetDescription>
          </SheetHeader>
          <div className="min-h-0 flex-1 overflow-hidden">
            <CustomizationSidebar />
          </div>
        </SheetContent>
      </Sheet>

      {/* Single reusable confirmation dialog driven purely by props */}
      <ConfirmDialog
        open={confirmKind !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmKind(null);
        }}
        title={dialogConfig.title}
        description={dialogConfig.description}
        confirmLabel={dialogConfig.confirmLabel}
        cancelLabel={t("dialogs.cancel")}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
