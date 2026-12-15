import { DEFAULT_THEME } from "@/features/theme-editor/data/defaultTheme";
import { deepEqual } from "@/lib/theme-utils";
import type { ThemeConfig } from "@/features/theme-editor/types/theme";
import type {
  ThemeEditorAction,
  ThemeEditorState,
} from "./themeEditorTypes";

export const THEME_STORAGE_KEY = "qubegrid-serakhabar-theme-v3";
const MAX_HISTORY = 50;

export const initialThemeEditorState: ThemeEditorState = {
  present: DEFAULT_THEME,
  saved: DEFAULT_THEME,
  past: [],
  future: [],
  activeTab: "general",
  previewMode: "desktop",
  hydrated: false,
};

function pushHistory(
  past: ThemeConfig[],
  previousPresent: ThemeConfig
): ThemeConfig[] {
  const next = [...past, previousPresent];
  return next.length > MAX_HISTORY ? next.slice(next.length - MAX_HISTORY) : next;
}

function swapIfDefault(
  value: string,
  bnVal: string,
  enVal: string,
  targetVal: string
): string {
  return value === bnVal || value === enVal ? targetVal : value;
}

/**
 * Translates any storefront string that still matches either the Bangla or English
 * default value into the active locale's default, while preserving custom user edits.
 */
export function translateDefaultStrings(
  config: ThemeConfig,
  bnDefault: ThemeConfig,
  enDefault: ThemeConfig,
  targetDefault: ThemeConfig
): ThemeConfig {
  return {
    ...config,
    general: {
      ...config.general,
      storeName: swapIfDefault(
        config.general.storeName,
        bnDefault.general.storeName,
        enDefault.general.storeName,
        targetDefault.general.storeName
      ),
    },
    header: {
      ...config.header,
      announcementText: swapIfDefault(
        config.header.announcementText,
        bnDefault.header.announcementText,
        enDefault.header.announcementText,
        targetDefault.header.announcementText
      ),
      navigationItems: config.header.navigationItems.map((item) => {
        const bnItem = bnDefault.header.navigationItems.find(
          (n) => n.id === item.id
        );
        const enItem = enDefault.header.navigationItems.find(
          (n) => n.id === item.id
        );
        const targetItem = targetDefault.header.navigationItems.find(
          (n) => n.id === item.id
        );
        if (!bnItem || !enItem || !targetItem) return item;
        return {
          ...item,
          label: swapIfDefault(
            item.label,
            bnItem.label,
            enItem.label,
            targetItem.label
          ),
        };
      }),
    },
    hero: {
      ...config.hero,
      heading: swapIfDefault(
        config.hero.heading,
        bnDefault.hero.heading,
        enDefault.hero.heading,
        targetDefault.hero.heading
      ),
      subheading: swapIfDefault(
        config.hero.subheading,
        bnDefault.hero.subheading,
        enDefault.hero.subheading,
        targetDefault.hero.subheading
      ),
      buttonText: swapIfDefault(
        config.hero.buttonText,
        bnDefault.hero.buttonText,
        enDefault.hero.buttonText,
        targetDefault.hero.buttonText
      ),
    },
    featuredProducts: {
      ...config.featuredProducts,
      heading: swapIfDefault(
        config.featuredProducts.heading,
        bnDefault.featuredProducts.heading,
        enDefault.featuredProducts.heading,
        targetDefault.featuredProducts.heading
      ),
    },
    footer: {
      ...config.footer,
      description: swapIfDefault(
        config.footer.description,
        bnDefault.footer.description,
        enDefault.footer.description,
        targetDefault.footer.description
      ),
      copyrightText: swapIfDefault(
        config.footer.copyrightText,
        bnDefault.footer.copyrightText,
        enDefault.footer.copyrightText,
        targetDefault.footer.copyrightText
      ),
    },
  };
}

/**
 * Safely merges a partially persisted localStorage payload with the current
 * schema defaults so older or incomplete snapshots never break hydration.
 */
export function mergeThemeWithDefaults(
  parsed: Partial<ThemeConfig>,
  defaults: ThemeConfig
): ThemeConfig {
  return {
    general: { ...defaults.general, ...(parsed.general ?? {}) },
    header: { ...defaults.header, ...(parsed.header ?? {}) },
    hero: { ...defaults.hero, ...(parsed.hero ?? {}) },
    featuredProducts: {
      ...defaults.featuredProducts,
      ...(parsed.featuredProducts ?? {}),
    },
    footer: { ...defaults.footer, ...(parsed.footer ?? {}) },
    sectionOrder:
      Array.isArray(parsed.sectionOrder) && parsed.sectionOrder.length > 0
        ? parsed.sectionOrder
        : defaults.sectionOrder,
  };
}

/**
 * Pure state reducer for theme customization, undo/redo history,
 * section reordering, and locale default synchronization.
 */
export function themeEditorReducer(
  state: ThemeEditorState,
  action: ThemeEditorAction
): ThemeEditorState {
  switch (action.type) {
    case "HYDRATE":
      return {
        ...state,
        present: action.theme,
        saved: action.theme,
        past: [],
        future: [],
        hydrated: true,
      };

    case "SYNC_LOCALE_TEXT": {
      const nextPresent = translateDefaultStrings(
        state.present,
        action.bnDefault,
        action.enDefault,
        action.targetDefault
      );
      const nextSaved = translateDefaultStrings(
        state.saved,
        action.bnDefault,
        action.enDefault,
        action.targetDefault
      );

      if (
        deepEqual(nextPresent, state.present) &&
        deepEqual(nextSaved, state.saved)
      ) {
        return state;
      }

      return {
        ...state,
        present: nextPresent,
        saved: nextSaved,
      };
    }

    case "UPDATE_SECTION": {
      const currentSection = state.present[action.section];
      const updatedSection = {
        ...currentSection,
        ...action.patch,
      };

      if (deepEqual(currentSection, updatedSection)) {
        return state;
      }

      return {
        ...state,
        present: {
          ...state.present,
          [action.section]: updatedSection,
        },
        past: pushHistory(state.past, state.present),
        future: [],
      };
    }

    case "REORDER_SECTIONS": {
      if (deepEqual(state.present.sectionOrder, action.order)) {
        return state;
      }

      return {
        ...state,
        present: {
          ...state.present,
          sectionOrder: action.order,
        },
        past: pushHistory(state.past, state.present),
        future: [],
      };
    }

    case "UNDO": {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        ...state,
        present: previous,
        past: state.past.slice(0, -1),
        future: [state.present, ...state.future].slice(0, MAX_HISTORY),
      };
    }

    case "REDO": {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return {
        ...state,
        present: next,
        past: pushHistory(state.past, state.present),
        future: state.future.slice(1),
      };
    }

    case "SAVE_THEME":
      return {
        ...state,
        saved: state.present,
      };

    case "DISCARD_CHANGES":
      return {
        ...state,
        present: state.saved,
        past: pushHistory(state.past, state.present),
        future: [],
      };

    case "RESET_DEFAULT":
      return {
        ...state,
        present: action.defaultTheme,
        saved: action.defaultTheme,
        past: pushHistory(state.past, state.present),
        future: [],
      };

    case "SET_TAB":
      return { ...state, activeTab: action.tab };

    case "SET_PREVIEW_MODE":
      return { ...state, previewMode: action.mode };

    default:
      return state;
  }
}
