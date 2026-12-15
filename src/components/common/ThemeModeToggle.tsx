"use client";

import React from "react";
import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { TooltipIconButton } from "./TooltipIconButton";

/**
 * Reusable Light/Dark theme toggle button powered by next-themes.
 */
export function ThemeModeToggle() {
  const { t } = useTranslation();
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <TooltipIconButton
      tooltip={t("toolbar.switchTheme")}
      ariaLabel={t("toolbar.switchTheme")}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunIcon className="scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
      <MoonIcon className="absolute scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
    </TooltipIconButton>
  );
}
