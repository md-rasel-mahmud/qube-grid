"use client";

import React, { useMemo } from "react";
import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { buildHeaderFields } from "@/features/theme-editor/schemas/editorFormSchemas";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import {
  addNavMenuItem,
  removeNavMenuItem,
  updateNavMenuItem,
} from "@/features/theme-editor/services/themeDomainService";
import type { HeaderSettings } from "@/features/theme-editor/types/theme";
import { DynamicFormRenderer } from "../DynamicFormRenderer";
import { EditableListSection } from "@/components/common/EditableListSection";
import { NavItemRow } from "../NavItemRow";

/**
 * Header customization tab (logo, announcement bar, and navigation links).
 */
export function HeaderTab() {
  const { t } = useTranslation();
  const { theme, updateSection } = useThemeEditor();
  const { navigationItems, showAnnouncementBar } = theme.header;

  const fields = useMemo(
    () => buildHeaderFields(t, showAnnouncementBar),
    [t, showAnnouncementBar]
  );

  return (
    <div className="flex flex-col gap-5">
      <DynamicFormRenderer
        fields={fields}
        values={theme.header as HeaderSettings & Record<string, unknown>}
        onChange={(key, value) => updateSection("header", { [key]: value })}
      />

      <Separator />

      <EditableListSection
        title={t("fields.header.navItemsTitle")}
        description={t("fields.header.navItemsDesc")}
        isEmpty={navigationItems.length === 0}
        emptyMessage={t("fields.header.emptyNav")}
        action={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              updateSection("header", {
                navigationItems: addNavMenuItem(
                  navigationItems,
                  t("fields.header.newLinkLabel")
                ),
              })
            }
          >
            <PlusIcon data-icon="inline-start" />
            {t("fields.header.addLink")}
          </Button>
        }
      >
        {navigationItems.map((item) => (
          <NavItemRow
            key={item.id}
            item={item}
            onUpdate={(id, field, value) =>
              updateSection("header", {
                navigationItems: updateNavMenuItem(
                  navigationItems,
                  id,
                  field,
                  value
                ),
              })
            }
            onRemove={(id) =>
              updateSection("header", {
                navigationItems: removeNavMenuItem(navigationItems, id),
              })
            }
          />
        ))}
      </EditableListSection>
    </div>
  );
}
