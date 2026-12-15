"use client";

import React, { useId } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { useThemeEditor } from "@/features/theme-editor/context/ThemeEditorContext";
import type { EditorTabId, ReorderableSectionId } from "@/features/theme-editor/types/theme";
import { PinnedSectionRow } from "./PinnedSectionRow";
import { SortableSectionRow } from "./SortableSectionRow";

const SECTION_TAB: Record<ReorderableSectionId, EditorTabId> = {
  hero: "hero",
  featuredProducts: "featuredProducts",
};

/**
 * Interactive drag-and-drop storefront section order manager.
 * Header and Footer are pinned structural anchors; body sections are sortable.
 */
export function SectionReorderPanel() {
  const dndId = useId();
  const { t } = useTranslation();
  const { theme, activeTab, setActiveTab, updateSection, reorderSections } =
    useThemeEditor();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = theme.sectionOrder.indexOf(
      active.id as ReorderableSectionId
    );
    const newIndex = theme.sectionOrder.indexOf(
      over.id as ReorderableSectionId
    );

    if (oldIndex !== -1 && newIndex !== -1) {
      reorderSections(arrayMove(theme.sectionOrder, oldIndex, newIndex));
    }
  };

  return (
    <div className="flex flex-col gap-2 border-b bg-muted/30 px-4 py-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-foreground">
          {t("layoutOrder.title")}
        </span>
        <span className="text-[11px] text-muted-foreground">
          {t("layoutOrder.dragHint")}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <PinnedSectionRow
          label={t("layoutOrder.header")}
          badgeText={t("layoutOrder.pinnedTop")}
          onSelect={() => setActiveTab("header")}
        />

        <DndContext
          id={dndId}
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={theme.sectionOrder}
            strategy={verticalListSortingStrategy}
          >
            {theme.sectionOrder.map((sectionId) => {
              const enabled =
                sectionId === "hero"
                  ? theme.hero.enabled
                  : theme.featuredProducts.enabled;
              const label =
                sectionId === "hero"
                  ? t("layoutOrder.heroSection")
                  : t("layoutOrder.featuredProducts");

              return (
                <SortableSectionRow
                  key={sectionId}
                  id={sectionId}
                  label={label}
                  enabled={enabled}
                  isActive={activeTab === SECTION_TAB[sectionId]}
                  hideLabel={t("layoutOrder.hideSection")}
                  showLabel={t("layoutOrder.showSection")}
                  onSelect={() => setActiveTab(SECTION_TAB[sectionId])}
                  onToggleVisibility={() => {
                    if (sectionId === "hero") {
                      updateSection("hero", { enabled: !theme.hero.enabled });
                    } else {
                      updateSection("featuredProducts", {
                        enabled: !theme.featuredProducts.enabled,
                      });
                    }
                  }}
                />
              );
            })}
          </SortableContext>
        </DndContext>

        <PinnedSectionRow
          label={t("layoutOrder.footer")}
          badgeText={t("layoutOrder.pinnedBottom")}
          onSelect={() => setActiveTab("footer")}
        />
      </div>
    </div>
  );
}
