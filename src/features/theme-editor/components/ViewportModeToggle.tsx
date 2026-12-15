"use client";

import React from "react";
import { MonitorIcon, SmartphoneIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useTranslation } from "@/lib/i18n/I18nContext";
import type { PreviewMode } from "@/features/theme-editor/types/theme";

interface ViewportModeToggleProps {
  value: PreviewMode;
  onChange: (mode: PreviewMode) => void;
}

/**
 * Reusable Desktop / Mobile preview viewport switcher.
 */
export function ViewportModeToggle({
  value,
  onChange,
}: ViewportModeToggleProps) {
  const { t } = useTranslation();

  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      value={[value]}
      onValueChange={(next) => {
        const mode = next[0] as PreviewMode | undefined;
        if (mode) onChange(mode);
      }}
      aria-label={t("toolbar.viewportLabel")}
      className="hidden sm:inline-flex"
    >
      <ToggleGroupItem value="desktop" aria-label={t("toolbar.desktop")}>
        <MonitorIcon />
        <span className="hidden md:inline">{t("toolbar.desktop")}</span>
      </ToggleGroupItem>
      <ToggleGroupItem value="mobile" aria-label={t("toolbar.mobile")}>
        <SmartphoneIcon />
        <span className="hidden md:inline">{t("toolbar.mobile")}</span>
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
