"use client";

import React, { useMemo } from "react";
import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { buildFooterFields } from "@/features/theme-editor/schemas/editorFormSchemas";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import { SOCIAL_PLATFORM_IDS } from "@/features/theme-editor/data/editorPresets";
import {
  addSocialLinkItem,
  removeSocialLinkItem,
  updateSocialLinkItem,
} from "@/features/theme-editor/services/themeDomainService";
import type { FooterSettings } from "@/features/theme-editor/types/theme";
import { DynamicFormRenderer } from "../DynamicFormRenderer";
import { EditableListSection } from "@/components/common/EditableListSection";
import { SocialLinkRow } from "../SocialLinkRow";

/**
 * Footer customization tab (description, copyright text, and social media links).
 */
export function FooterTab() {
  const { t } = useTranslation();
  const { theme, updateSection } = useThemeEditor();
  const { socialLinks } = theme.footer;

  const fields = useMemo(() => buildFooterFields(t), [t]);

  const platformOptions = useMemo(
    () =>
      SOCIAL_PLATFORM_IDS.map((platform) => ({
        value: platform,
        label: t(`socialPlatforms.${platform}`),
      })),
    [t],
  );

  return (
    <div className="flex flex-col gap-5">
      <DynamicFormRenderer
        fields={fields}
        values={theme.footer as FooterSettings & Record<string, unknown>}
        onChange={(key, value) => updateSection("footer", { [key]: value })}
      />

      <Separator />

      <EditableListSection
        title={t("fields.footer.socialLinksTitle")}
        description={t("fields.footer.socialLinksDesc")}
        isEmpty={socialLinks.length === 0}
        emptyMessage={t("fields.footer.emptySocial")}
        action={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              updateSection("footer", {
                socialLinks: addSocialLinkItem(socialLinks),
              })
            }
          >
            <PlusIcon data-icon="inline-start" />
            {t("fields.footer.addSocial")}
          </Button>
        }
      >
        {socialLinks.map((link) => (
          <SocialLinkRow
            key={link.id}
            link={link}
            platformOptions={platformOptions}
            onUpdate={(id, field, value) =>
              updateSection("footer", {
                socialLinks: updateSocialLinkItem(
                  socialLinks,
                  id,
                  field,
                  value,
                ),
              })
            }
            onRemove={(id) =>
              updateSection("footer", {
                socialLinks: removeSocialLinkItem(socialLinks, id),
              })
            }
          />
        ))}
      </EditableListSection>
    </div>
  );
}
