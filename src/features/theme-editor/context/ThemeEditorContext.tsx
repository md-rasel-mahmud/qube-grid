"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { toast } from "sonner";
import { useTranslation } from "@/lib/i18n/I18nContext";
import { createDefaultTheme } from "@/features/theme-editor/data/defaultTheme";
import { useEditorShortcuts } from "@/features/theme-editor/hooks/useEditorShortcuts";
import { deepEqual } from "@/lib/theme-utils";
import {
  readJsonStorage,
  removeStorage,
  writeJsonStorage,
} from "@/lib/storage";
import type {
  EditorTabId,
  PreviewMode,
  ReorderableSectionId,
  ThemeConfig,
} from "@/features/theme-editor/types/theme";
import {
  initialThemeEditorState,
  mergeThemeWithDefaults,
  THEME_STORAGE_KEY,
  themeEditorReducer,
} from "./themeEditorReducer";
import type {
  EditableSectionKey,
  ThemeEditorContextValue,
} from "./themeEditorTypes";

export type { EditableSectionKey };

const ThemeEditorContext = createContext<ThemeEditorContextValue | null>(null);

/**
 * Provides storefront theme state, undo/redo history, localStorage persistence,
 * and locale-aware default synchronization to the customization dashboard.
 */
export function ThemeEditorProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t, lang } = useTranslation();
  const [state, dispatch] = useReducer(
    themeEditorReducer,
    initialThemeEditorState
  );

  const localeDefaultTheme = useMemo(() => createDefaultTheme(lang), [lang]);

  // Hydrate saved theme from browser storage once on client mount
  useEffect(() => {
    const parsed = readJsonStorage<Partial<ThemeConfig>>(THEME_STORAGE_KEY);
    dispatch({
      type: "HYDRATE",
      theme: parsed
        ? mergeThemeWithDefaults(parsed, localeDefaultTheme)
        : localeDefaultTheme,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Synchronize default storefront copy whenever the user switches BN <-> EN
  useEffect(() => {
    if (!state.hydrated) return;
    dispatch({
      type: "SYNC_LOCALE_TEXT",
      bnDefault: createDefaultTheme("bn"),
      enDefault: createDefaultTheme("en"),
      targetDefault: localeDefaultTheme,
    });
  }, [lang, localeDefaultTheme, state.hydrated]);

  const undo = useCallback(() => dispatch({ type: "UNDO" }), []);
  const redo = useCallback(() => dispatch({ type: "REDO" }), []);

  useEditorShortcuts({ onUndo: undo, onRedo: redo });

  const updateSection = useCallback(
    <K extends EditableSectionKey>(
      section: K,
      patch: Partial<ThemeConfig[K]>
    ) => {
      dispatch({ type: "UPDATE_SECTION", section, patch });
    },
    []
  );

  const reorderSections = useCallback((order: ReorderableSectionId[]) => {
    dispatch({ type: "REORDER_SECTIONS", order });
  }, []);

  const saveTheme = useCallback(() => {
    const ok = writeJsonStorage(THEME_STORAGE_KEY, state.present);
    if (ok) {
      dispatch({ type: "SAVE_THEME" });
      toast.success(t("toasts.saved"));
    } else {
      toast.error(t("toasts.storageError"));
    }
  }, [state.present, t]);

  const discardChanges = useCallback(() => {
    dispatch({ type: "DISCARD_CHANGES" });
    toast.success(t("toasts.discarded"));
  }, [t]);

  const resetToDefault = useCallback(() => {
    removeStorage(THEME_STORAGE_KEY);
    dispatch({ type: "RESET_DEFAULT", defaultTheme: localeDefaultTheme });
    toast.success(t("toasts.reset"));
  }, [localeDefaultTheme, t]);

  const setActiveTab = useCallback((tab: EditorTabId) => {
    dispatch({ type: "SET_TAB", tab });
  }, []);

  const setActiveHeroSlideIndex = useCallback((index: number) => {
    dispatch({ type: "SET_HERO_SLIDE_INDEX", index });
  }, []);

  const setPreviewMode = useCallback((mode: PreviewMode) => {
    dispatch({ type: "SET_PREVIEW_MODE", mode });
  }, []);

  const hasUnsavedChanges = useMemo(
    () => !deepEqual(state.present, state.saved),
    [state.present, state.saved]
  );

  const isDefaultTheme = useMemo(
    () => deepEqual(state.present, localeDefaultTheme),
    [state.present, localeDefaultTheme]
  );

  const value = useMemo<ThemeEditorContextValue>(
    () => ({
      theme: state.present,
      activeTab: state.activeTab,
      activeHeroSlideIndex: state.activeHeroSlideIndex,
      previewMode: state.previewMode,
      canUndo: state.past.length > 0,
      canRedo: state.future.length > 0,
      hasUnsavedChanges,
      isDefaultTheme,
      updateSection,
      reorderSections,
      undo,
      redo,
      saveTheme,
      discardChanges,
      resetToDefault,
      setActiveTab,
      setActiveHeroSlideIndex,
      setPreviewMode,
    }),
    [
      state.present,
      state.activeTab,
      state.activeHeroSlideIndex,
      state.previewMode,
      state.past.length,
      state.future.length,
      hasUnsavedChanges,
      isDefaultTheme,
      updateSection,
      reorderSections,
      undo,
      redo,
      saveTheme,
      discardChanges,
      resetToDefault,
      setActiveTab,
      setActiveHeroSlideIndex,
      setPreviewMode,
    ]
  );

  return (
    <ThemeEditorContext.Provider value={value}>
      {children}
    </ThemeEditorContext.Provider>
  );
}

/**
 * Consumes the theme editor context inside client components.
 */
export function useThemeEditor(): ThemeEditorContextValue {
  const ctx = useContext(ThemeEditorContext);
  if (!ctx) {
    throw new Error("useThemeEditor must be used within a ThemeEditorProvider");
  }
  return ctx;
}
