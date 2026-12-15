import { MOCK_PRODUCTS } from "@/features/theme-editor/data/mockProducts";
import {
  translate,
  type SupportedLanguage,
} from "@/lib/i18n/translate";
import type { Product, ThemeConfig } from "@/features/theme-editor/types/theme";

/**
 * Builds localized default products from the predefined catalog.
 */
export function createDefaultProducts(
  lang: SupportedLanguage = "bn"
): Product[] {
  const t = (key: string) => translate(lang, key);
  return MOCK_PRODUCTS.map((product) => ({
    ...product,
    name: t(`products.${product.id}.name`),
    category: t(`products.${product.id}.category`),
    badge: t(`products.${product.id}.badge`),
    description: t(`products.${product.id}.description`),
  }));
}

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
      slides: [
        {
          id: "hero-jhola",
          timeLabel: t("heroSlides.slide1.timeLabel"),
          title: t("defaults.heroHeading"),
          subheading: t("defaults.heroSubheading"),
          imageUrl: "/assets/products/jhola-gur.png",
          price: 400,
          buttonText: t("defaults.heroButtonText"),
          buttonUrl: "#featured-products",
        },
        {
          id: "hero-bij",
          timeLabel: t("heroSlides.slide2.timeLabel"),
          title: t("heroSlides.slide2.title"),
          subheading: t("heroSlides.slide2.subheading"),
          imageUrl: "/assets/products/bij-gur.png",
          price: 450,
          buttonText: t("heroSlides.slide2.buttonText"),
          buttonUrl: "#featured-products",
        },
        {
          id: "hero-patali",
          timeLabel: t("heroSlides.slide3.timeLabel"),
          title: t("heroSlides.slide3.title"),
          subheading: t("heroSlides.slide3.subheading"),
          imageUrl: "/assets/products/patali-gur.png",
          price: 480,
          buttonText: t("heroSlides.slide3.buttonText"),
          buttonUrl: "#featured-products",
        },
        {
          id: "hero-danadar",
          timeLabel: t("heroSlides.slide4.timeLabel"),
          title: t("heroSlides.slide4.title"),
          subheading: t("heroSlides.slide4.subheading"),
          imageUrl: "/assets/products/danadar-gur.png",
          price: 460,
          buttonText: t("heroSlides.slide4.buttonText"),
          buttonUrl: "#featured-products",
        },
      ],
    },
    featuredProducts: {
      enabled: true,
      heading: t("defaults.featuredHeading"),
      displayCount: 4,
      selectedProductIds: ["prod-1", "prod-2", "prod-3", "prod-4", "prod-5"],
      products: createDefaultProducts(lang),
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
