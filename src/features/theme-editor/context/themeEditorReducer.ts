import { DEFAULT_THEME } from "@/features/theme-editor/data/defaultTheme";
import { deepEqual } from "@/lib/theme-utils";
import type { ThemeConfig } from "@/features/theme-editor/types/theme";
import type {
  ThemeEditorAction,
  ThemeEditorState,
} from "./themeEditorTypes";

export const THEME_STORAGE_KEY = "qubegrid-serakhabar-theme-v5";
const MAX_HISTORY = 50;

export const initialThemeEditorState: ThemeEditorState = {
  present: DEFAULT_THEME,
  saved: DEFAULT_THEME,
  past: [],
  future: [],
  activeTab: "general",
  activeHeroSlideIndex: 0,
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
      slides: config.hero.slides.map((slide) => {
        const bnSlide = bnDefault.hero.slides.find((s) => s.id === slide.id);
        const enSlide = enDefault.hero.slides.find((s) => s.id === slide.id);
        const targetSlide = targetDefault.hero.slides.find(
          (s) => s.id === slide.id
        );
        if (!bnSlide || !enSlide || !targetSlide) return slide;
        return {
          ...slide,
          timeLabel: swapIfDefault(
            slide.timeLabel,
            bnSlide.timeLabel,
            enSlide.timeLabel,
            targetSlide.timeLabel
          ),
          title: swapIfDefault(
            slide.title,
            bnSlide.title,
            enSlide.title,
            targetSlide.title
          ),
          subheading: swapIfDefault(
            slide.subheading,
            bnSlide.subheading,
            enSlide.subheading,
            targetSlide.subheading
          ),
          buttonText: swapIfDefault(
            slide.buttonText,
            bnSlide.buttonText,
            enSlide.buttonText,
            targetSlide.buttonText
          ),
        };
      }),
    },
    featuredProducts: {
      ...config.featuredProducts,
      heading: swapIfDefault(
        config.featuredProducts.heading,
        bnDefault.featuredProducts.heading,
        enDefault.featuredProducts.heading,
        targetDefault.featuredProducts.heading
      ),
      products: config.featuredProducts.products.map((product) => {
        const bnProd = bnDefault.featuredProducts.products.find(
          (p) => p.id === product.id
        );
        const enProd = enDefault.featuredProducts.products.find(
          (p) => p.id === product.id
        );
        const targetProd = targetDefault.featuredProducts.products.find(
          (p) => p.id === product.id
        );
        if (!bnProd || !enProd || !targetProd) return product;
        return {
          ...product,
          name: swapIfDefault(
            product.name,
            bnProd.name,
            enProd.name,
            targetProd.name
          ),
          category: swapIfDefault(
            product.category,
            bnProd.category,
            enProd.category,
            targetProd.category
          ),
          badge: swapIfDefault(
            product.badge ?? "",
            bnProd.badge ?? "",
            enProd.badge ?? "",
            targetProd.badge ?? ""
          ),
          description: swapIfDefault(
            product.description,
            bnProd.description,
            enProd.description,
            targetProd.description
          ),
        };
      }),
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
    hero: {
      enabled: parsed.hero?.enabled ?? defaults.hero.enabled,
      slides:
        Array.isArray(parsed.hero?.slides) && parsed.hero.slides.length > 0
          ? parsed.hero.slides
          : defaults.hero.slides,
    },
    featuredProducts: {
      ...defaults.featuredProducts,
      ...(parsed.featuredProducts ?? {}),
      products:
        Array.isArray(parsed.featuredProducts?.products) &&
        parsed.featuredProducts.products.length > 0
          ? parsed.featuredProducts.products
          : defaults.featuredProducts.products,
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

    case "SET_HERO_SLIDE_INDEX":
      return { ...state, activeHeroSlideIndex: Math.max(0, action.index) };

    case "SET_PREVIEW_MODE":
      return { ...state, previewMode: action.mode };

    default:
      return state;
  }
}
