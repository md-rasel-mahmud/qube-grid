"use client";

import React, { useMemo } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { EditableListSection } from "@/components/common/EditableListSection";
import { TooltipIconButton } from "@/components/common/TooltipIconButton";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import {
  buildHeroSectionToggleFields,
  buildHeroSlideFields,
} from "@/features/theme-editor/schemas/editorFormSchemas";
import {
  addHeroSlideItem,
  removeHeroSlideItem,
  updateHeroSlideItem,
} from "@/features/theme-editor/services/themeDomainService";
import type { HeroSettings, HeroSlide } from "@/features/theme-editor/types/theme";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { formatNumber } from "@/lib/theme-utils";
import { DynamicFormRenderer } from "../DynamicFormRenderer";

/**
 * Hero customization tab supporting section visibility, adding/removing carousel slides,
 * and editing every slide's badge, title, description, price, image, and CTA.
 */
export function HeroTab() {
  const { t, lang } = useTranslation();
  const {
    theme,
    activeHeroSlideIndex,
    setActiveHeroSlideIndex,
    updateSection,
  } = useThemeEditor();

  const { slides } = theme.hero;
  const safeIndex = Math.min(activeHeroSlideIndex, Math.max(0, slides.length - 1));
  const activeSlide = slides[safeIndex];

  const toggleFields = useMemo(() => buildHeroSectionToggleFields(t), [t]);
  const slideFields = useMemo(() => buildHeroSlideFields(t), [t]);

  const handleAddSlide = () => {
    const nextSlides = addHeroSlideItem(slides, {
      timeLabel: t("fields.hero.newSlideTimeLabel"),
      title: t("fields.hero.newSlideTitle"),
      subheading: t("fields.hero.newSlideSubheading"),
      buttonText: t("fields.hero.newSlideButtonText"),
    });
    updateSection("hero", { slides: nextSlides });
    setActiveHeroSlideIndex(nextSlides.length - 1);
  };

  const handleRemoveActiveSlide = () => {
    if (!activeSlide || slides.length <= 1) return;
    const nextSlides = removeHeroSlideItem(slides, activeSlide.id);
    updateSection("hero", { slides: nextSlides });
    setActiveHeroSlideIndex(Math.min(safeIndex, nextSlides.length - 1));
  };

  return (
    <div className="flex flex-col gap-5">
      <DynamicFormRenderer
        fields={toggleFields}
        values={
          { enabled: theme.hero.enabled } as Pick<HeroSettings, "enabled"> &
            Record<string, unknown>
        }
        onChange={(key, value) => updateSection("hero", { [key]: value })}
      />

      <Separator />

      <EditableListSection
        title={t("fields.hero.slidesTitle", {
          count: formatNumber(slides.length, lang),
        })}
        description={t("fields.hero.slidesDesc")}
        action={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAddSlide}
          >
            <PlusIcon data-icon="inline-start" />
            {t("fields.hero.addSlide")}
          </Button>
        }
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <ToggleGroup
              variant="outline"
              size="sm"
              value={[String(safeIndex)]}
              onValueChange={(next) => {
                const idx = Number(next[0]);
                if (!Number.isNaN(idx)) setActiveHeroSlideIndex(idx);
              }}
              className="w-max"
            >
              {slides.map((slide, idx) => (
                <ToggleGroupItem key={slide.id} value={String(idx)}>
                  {t("fields.hero.slideItem", {
                    index: formatNumber(idx + 1, lang),
                  })}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <TooltipIconButton
            tooltip={t("fields.hero.removeSlide")}
            ariaLabel={t("fields.hero.removeSlide")}
            variant="ghost"
            size="icon-sm"
            disabled={slides.length <= 1}
            onClick={handleRemoveActiveSlide}
          >
            <Trash2Icon />
          </TooltipIconButton>
        </div>
      </EditableListSection>

      {activeSlide ? (
        <DynamicFormRenderer
          fields={slideFields}
          values={activeSlide as HeroSlide & Record<string, unknown>}
          onChange={(key, value) =>
            updateSection("hero", {
              slides: updateHeroSlideItem(slides, activeSlide.id, {
                [key]: value,
              }),
            })
          }
        />
      ) : null}
    </div>
  );
}
