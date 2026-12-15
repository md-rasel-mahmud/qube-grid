import type React from "react";
import {
  HERO_SECONDARY_SLIDES,
  SOCIAL_PLATFORM_IDS,
} from "@/features/theme-editor/data/editorPresets";
import {
  createId,
  getContrastColor,
  getFontCssVariable,
} from "@/lib/theme-utils";
import type {
  GeneralSettings,
  HeroSettings,
  HeroSlide,
  NavMenuItem,
  Product,
  SocialLink,
} from "@/features/theme-editor/types/theme";

/**
 * Computes scoped CSS custom properties for the live storefront preview container
 * so storefront theme changes never leak into the editor chrome.
 */
export function buildStorefrontCssVars(
  general: GeneralSettings
): React.CSSProperties {
  return {
    "--store-primary": general.primaryColor,
    "--store-secondary": general.secondaryColor,
    "--store-primary-fg": getContrastColor(general.primaryColor),
    "--store-secondary-fg": getContrastColor(general.secondaryColor),
    "--store-font": getFontCssVariable(general.fontFamily),
    fontFamily: "var(--store-font)",
  } as React.CSSProperties;
}

/**
 * Filters the product catalog to the user-selected IDs and caps by displayCount.
 */
export function getVisibleFeaturedProducts(
  catalog: readonly Product[],
  selectedIds: readonly string[],
  displayCount: number
): Product[] {
  const selectedSet = new Set(selectedIds);
  const visible: Product[] = [];
  for (const product of catalog) {
    if (selectedSet.has(product.id)) {
      visible.push(product);
      if (visible.length >= displayCount) break;
    }
  }
  return visible;
}

/**
 * Composes the hero carousel slides by combining the live-editable first slide
 * with localized secondary showcase slides.
 */
export function buildHeroSlides(
  hero: HeroSettings,
  t: (key: string) => string
): HeroSlide[] {
  const primarySlide: HeroSlide = {
    id: "hero-jhola",
    timeLabel: t("heroSlides.slide1.timeLabel"),
    title: hero.heading,
    subheading: hero.subheading,
    imageUrl: hero.backgroundImageUrl,
    price: 400,
    buttonText: hero.buttonText,
    buttonUrl: hero.buttonUrl,
  };

  const secondarySlides: HeroSlide[] = HERO_SECONDARY_SLIDES.map((item) => ({
    id: item.id,
    timeLabel: t(`heroSlides.${item.slideKey}.timeLabel`),
    title: t(`heroSlides.${item.slideKey}.title`),
    subheading: t(`heroSlides.${item.slideKey}.subheading`),
    imageUrl: item.imageUrl,
    price: item.price,
    buttonText: t(`heroSlides.${item.slideKey}.buttonText`),
    buttonUrl: item.buttonUrl,
  }));

  return [primarySlide, ...secondarySlides];
}

/* ---------- Navigation Menu CRUD ---------- */

export function addNavMenuItem(
  items: readonly NavMenuItem[],
  defaultLabel: string
): NavMenuItem[] {
  return [
    ...items,
    { id: createId("nav"), label: defaultLabel, url: "#section" },
  ];
}

export function updateNavMenuItem(
  items: readonly NavMenuItem[],
  id: string,
  field: keyof Omit<NavMenuItem, "id">,
  value: string
): NavMenuItem[] {
  return items.map((item) =>
    item.id === id ? { ...item, [field]: value } : item
  );
}

export function removeNavMenuItem(
  items: readonly NavMenuItem[],
  id: string
): NavMenuItem[] {
  return items.filter((item) => item.id !== id);
}

/* ---------- Social Links CRUD ---------- */

export function addSocialLinkItem(links: readonly SocialLink[]): SocialLink[] {
  const used = new Set(links.map((link) => link.platform));
  const nextPlatform =
    SOCIAL_PLATFORM_IDS.find((platform) => !used.has(platform)) ?? "facebook";
  return [...links, { id: createId("soc"), platform: nextPlatform, url: "" }];
}

export function updateSocialLinkItem(
  links: readonly SocialLink[],
  id: string,
  field: keyof Omit<SocialLink, "id">,
  value: string
): SocialLink[] {
  return links.map((link) =>
    link.id === id ? { ...link, [field]: value } : link
  );
}

export function removeSocialLinkItem(
  links: readonly SocialLink[],
  id: string
): SocialLink[] {
  return links.filter((link) => link.id !== id);
}

/* ---------- Product Selection Helpers ---------- */

export function toggleProductSelection(
  selectedIds: readonly string[],
  productId: string
): string[] {
  return selectedIds.includes(productId)
    ? selectedIds.filter((id) => id !== productId)
    : [...selectedIds, productId];
}
