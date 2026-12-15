"use client";

import React, { useMemo } from "react";
import { buildHeroFields } from "@/features/theme-editor/schemas/editorFormSchemas";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import type { HeroSettings } from "@/features/theme-editor/types/theme";
import { DynamicFormRenderer } from "../DynamicFormRenderer";

/**
 * Hero section customization tab (visibility, copy, image, and CTA).
 */
export function HeroTab() {
  const { t } = useTranslation();
  const { theme, updateSection } = useThemeEditor();
  const fields = useMemo(() => buildHeroFields(t), [t]);

  return (
    <DynamicFormRenderer
      fields={fields}
      values={theme.hero as HeroSettings & Record<string, unknown>}
      onChange={(key, value) => updateSection("hero", { [key]: value })}
    />
  );
}
