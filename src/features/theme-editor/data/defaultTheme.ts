import {
  translate,
  type SupportedLanguage,
} from "@/lib/i18n/translate";
import type { ThemeConfig } from "@/features/theme-editor/types/theme";

/**
 * Builds the default ThemeConfig for the given locale ('bn' | 'en')
 * using the local JSON dictionaries.
 */
export function createDefaultTheme(
  lang: SupportedLanguage = "bn"
): ThemeConfig {
  const t = (key: string) => translate(lang, key);

  return {
    general: {
      storeName: t("defaults.storeName"),
      primaryColor: "#be123c",
      secondaryColor: "#18181b",
      fontFamily: "inter",
    },
    header: {
      logoUrl: "",
      navigationItems: [
        { id: "nav-1", label: t("defaults.nav1"), url: "#featured-products" },
        { id: "nav-2", label: t("defaults.nav2"), url: "#khejurer-gur" },
        { id: "nav-3", label: t("defaults.nav3"), url: "#homemade" },
        { id: "nav-4", label: t("defaults.nav4"), url: "#our-story" },
      ],
      showAnnouncementBar: true,
      announcementText: t("defaults.announcementText"),
    },
    hero: {
      enabled: true,
      heading: t("defaults.heroHeading"),
      subheading: t("defaults.heroSubheading"),
      backgroundImageUrl: "/assets/products/jhola-gur.png",
      buttonText: t("defaults.heroButtonText"),
      buttonUrl: "#featured-products",
    },
    featuredProducts: {
      enabled: true,
      heading: t("defaults.featuredHeading"),
      displayCount: 4,
      selectedProductIds: ["prod-1", "prod-2", "prod-3", "prod-4", "prod-5"],
    },
    footer: {
      description: t("defaults.footerDescription"),
      socialLinks: [
        {
          id: "soc-1",
          platform: "facebook",
          url: "https://facebook.com/serakhabar",
        },
        {
          id: "soc-2",
          platform: "instagram",
          url: "https://instagram.com/serakhabar",
        },
        {
          id: "soc-3",
          platform: "youtube",
          url: "https://youtube.com/@serakhabar",
        },
      ],
      copyrightText: t("defaults.copyrightText"),
    },
    sectionOrder: ["hero", "featuredProducts"],
  };
}

export const DEFAULT_THEME: ThemeConfig = createDefaultTheme("bn");
