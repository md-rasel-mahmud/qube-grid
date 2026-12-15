"use client";

import React, { useMemo } from "react";
import { buildGeneralFields } from "@/features/theme-editor/schemas/editorFormSchemas";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import type { GeneralSettings } from "@/features/theme-editor/types/theme";
import { DynamicFormRenderer } from "../DynamicFormRenderer";

/**
 * General theme settings tab (store name, primary/secondary colors, typography).
 */
export function GeneralTab() {
  const { t } = useTranslation();
  const { theme, updateSection } = useThemeEditor();
  const fields = useMemo(() => buildGeneralFields(t), [t]);

  return (
    <DynamicFormRenderer
      fields={fields}
      values={theme.general as GeneralSettings & Record<string, unknown>}
      onChange={(key, value) => updateSection("general", { [key]: value })}
    />
  );
}
