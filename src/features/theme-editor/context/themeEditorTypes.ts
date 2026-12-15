import type {
  EditorTabId,
  PreviewMode,
  ReorderableSectionId,
  ThemeConfig,
} from "@/features/theme-editor/types/theme";

export type EditableSectionKey =
  | "general"
  | "header"
  | "hero"
  | "featuredProducts"
  | "footer";

export interface ThemeEditorState {
  /** Live draft configuration rendered in the storefront preview */
  present: ThemeConfig;
  /** Last persisted snapshot used to compute unsaved changes */
  saved: ThemeConfig;
  /** Undo history stack (bounded to MAX_HISTORY) */
  past: ThemeConfig[];
  /** Redo history stack cleared on any new edit */
  future: ThemeConfig[];
  activeTab: EditorTabId;
  activeHeroSlideIndex: number;
  previewMode: PreviewMode;
  hydrated: boolean;
}

export type ThemeEditorAction =
  | {
      type: "UPDATE_SECTION";
      section: EditableSectionKey;
      patch: Partial<ThemeConfig[EditableSectionKey]>;
    }
  | {
      type: "REORDER_SECTIONS";
      order: ReorderableSectionId[];
    }
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "SAVE_THEME" }
  | { type: "DISCARD_CHANGES" }
  | { type: "RESET_DEFAULT"; defaultTheme: ThemeConfig }
  | {
      type: "SYNC_LOCALE_TEXT";
      bnDefault: ThemeConfig;
      enDefault: ThemeConfig;
      targetDefault: ThemeConfig;
    }
  | { type: "HYDRATE"; theme: ThemeConfig }
  | { type: "SET_TAB"; tab: EditorTabId }
  | { type: "SET_HERO_SLIDE_INDEX"; index: number }
  | { type: "SET_PREVIEW_MODE"; mode: PreviewMode };

export interface ThemeEditorContextValue {
  theme: ThemeConfig;
  activeTab: EditorTabId;
  activeHeroSlideIndex: number;
  previewMode: PreviewMode;
  canUndo: boolean;
  canRedo: boolean;
  hasUnsavedChanges: boolean;
  isDefaultTheme: boolean;
  updateSection: <K extends EditableSectionKey>(
    section: K,
    patch: Partial<ThemeConfig[K]>
  ) => void;
  reorderSections: (order: ReorderableSectionId[]) => void;
  undo: () => void;
  redo: () => void;
  saveTheme: () => void;
  discardChanges: () => void;
  resetToDefault: () => void;
  setActiveTab: (tab: EditorTabId) => void;
  setActiveHeroSlideIndex: (index: number) => void;
  setPreviewMode: (mode: PreviewMode) => void;
}
