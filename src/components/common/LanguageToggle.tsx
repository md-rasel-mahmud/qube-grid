"use client";

import React from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  useTranslation,
  type SupportedLanguage,
} from "@/lib/i18n/I18nContext";

/**
 * Reusable Bangla / English (বাং / EN) language switcher backed by I18nContext.
 */
export function LanguageToggle() {
  const { t, lang, setLang } = useTranslation();

  const handleChange = (next: string[]) => {
    const nextLang = next[0] as SupportedLanguage | undefined;
    if (nextLang && nextLang !== lang) {
      setLang(nextLang);
    }
  };

  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      value={[lang]}
      onValueChange={handleChange}
      aria-label={t("toolbar.languageLabel")}
    >
      <ToggleGroupItem value="bn" aria-label="বাংলা">
        বাং
      </ToggleGroupItem>
      <ToggleGroupItem value="en" aria-label="English">
        EN
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
