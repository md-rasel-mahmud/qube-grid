"use client";

import React from "react";
import {
  PanelLeftCloseIcon,
  PanelLeftIcon,
  PanelLeftOpenIcon,
  Redo2Icon,
  RotateCcwIcon,
  SaveIcon,
  Undo2Icon,
  XCircleIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { LanguageToggle } from "@/components/common/LanguageToggle";
import { ThemeModeToggle } from "@/components/common/ThemeModeToggle";
import { TooltipIconButton } from "@/components/common/TooltipIconButton";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import { BrandHeader } from "./BrandHeader";
import { ViewportModeToggle } from "./ViewportModeToggle";

interface TopToolbarProps {
  desktopSidebarOpen: boolean;
  onToggleDesktopSidebar: () => void;
  onOpenMobileSidebar: () => void;
  onRequestDiscard: () => void;
  onRequestReset: () => void;
}

/**
 * Top application bar composing sidebar toggles, brand identity, viewport switcher,
 * language & theme controls, history actions, and save/discard controls.
 */
export function TopToolbar({
  desktopSidebarOpen,
  onToggleDesktopSidebar,
  onOpenMobileSidebar,
  onRequestDiscard,
  onRequestReset,
}: TopToolbarProps) {
  const { t } = useTranslation();
  const {
    theme,
    previewMode,
    canUndo,
    canRedo,
    hasUnsavedChanges,
    isDefaultTheme,
    setPreviewMode,
    undo,
    redo,
    saveTheme,
  } = useThemeEditor();

  const sidebarToggleLabel = desktopSidebarOpen
    ? t("toolbar.collapseSidebar")
    : t("toolbar.expandSidebar");

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b bg-background px-3 sm:gap-4 sm:px-4">
      {/* Left: Sidebar Toggle + App Brand */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onOpenMobileSidebar}
          className="lg:hidden"
        >
          <PanelLeftIcon data-icon="inline-start" />
          <span>{t("toolbar.editSidebar")}</span>
        </Button>

        <TooltipIconButton
          tooltip={sidebarToggleLabel}
          ariaLabel={sidebarToggleLabel}
          onClick={onToggleDesktopSidebar}
          className="hidden lg:inline-flex"
        >
          {desktopSidebarOpen ? <PanelLeftCloseIcon /> : <PanelLeftOpenIcon />}
        </TooltipIconButton>

        <BrandHeader activeStoreName={theme.general.storeName} />
      </div>

      {/* Center: Desktop / Mobile Viewport Switcher */}
      <ViewportModeToggle value={previewMode} onChange={setPreviewMode} />

      {/* Right: Language, Theme, Undo/Redo, Reset/Discard, Save */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <LanguageToggle />
        <ThemeModeToggle />

        <div className="hidden items-center gap-1 sm:flex">
          <TooltipIconButton
            tooltip={t("toolbar.undoTooltip")}
            ariaLabel={t("toolbar.undo")}
            onClick={undo}
            disabled={!canUndo}
          >
            <Undo2Icon />
          </TooltipIconButton>

          <TooltipIconButton
            tooltip={t("toolbar.redoTooltip")}
            ariaLabel={t("toolbar.redo")}
            onClick={redo}
            disabled={!canRedo}
          >
            <Redo2Icon />
          </TooltipIconButton>
        </div>

        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onRequestReset}
                disabled={isDefaultTheme}
                className="hidden xl:inline-flex"
              />
            }
          >
            <RotateCcwIcon data-icon="inline-start" />
            {t("toolbar.reset")}
          </TooltipTrigger>
          <TooltipContent>{t("toolbar.resetTooltip")}</TooltipContent>
        </Tooltip>

        {hasUnsavedChanges && (
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={onRequestDiscard}
          >
            <XCircleIcon data-icon="inline-start" />
            <span className="hidden sm:inline">{t("toolbar.discard")}</span>
          </Button>
        )}

        <Button
          type="button"
          variant="default"
          size="sm"
          disabled={!hasUnsavedChanges}
          onClick={saveTheme}
        >
          <SaveIcon data-icon="inline-start" />
          {t("toolbar.save")}
        </Button>
      </div>
    </header>
  );
}
