import type React from "react";
import { SOCIAL_PLATFORM_IDS } from "@/features/theme-editor/data/editorPresets";
import {
  createId,
  getContrastColor,
  getFontCssVariable,
} from "@/lib/theme-utils";
import type {
  GeneralSettings,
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

/* ---------- Hero Carousel Slides CRUD ---------- */

export function addHeroSlideItem(
  slides: readonly HeroSlide[],
  defaults: {
    timeLabel: string;
    title: string;
    subheading: string;
    buttonText: string;
  }
): HeroSlide[] {
  return [
    ...slides,
    {
      id: createId("hero"),
      timeLabel: defaults.timeLabel,
      title: defaults.title,
      subheading: defaults.subheading,
      imageUrl: "/assets/products/box-patali.png",
      price: 500,
      buttonText: defaults.buttonText,
      buttonUrl: "#featured-products",
    },
  ];
}

export function updateHeroSlideItem(
  slides: readonly HeroSlide[],
  id: string,
  patch: Partial<Omit<HeroSlide, "id">>
): HeroSlide[] {
  return slides.map((slide) =>
    slide.id === id ? { ...slide, ...patch } : slide
  );
}

export function removeHeroSlideItem(
  slides: readonly HeroSlide[],
  id: string
): HeroSlide[] {
  if (slides.length <= 1) return [...slides];
  return slides.filter((slide) => slide.id !== id);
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

/* ---------- Product Selection & Catalog CRUD ---------- */

export function toggleProductSelection(
  selectedIds: readonly string[],
  productId: string
): string[] {
  return selectedIds.includes(productId)
    ? selectedIds.filter((id) => id !== productId)
    : [...selectedIds, productId];
}

export function addProductItem(
  products: readonly Product[],
  defaults: {
    name: string;
    category: string;
    badge: string;
    description: string;
  }
): { products: Product[]; created: Product } {
  const created: Product = {
    id: createId("prod"),
    name: defaults.name,
    category: defaults.category,
    price: 450,
    rating: 4.9,
    reviewCount: 1,
    badge: defaults.badge,
    description: defaults.description,
    imageUrl: "/assets/products/jhola-gur.png",
  };
  return { products: [...products, created], created };
}

export function updateProductItem(
  products: readonly Product[],
  id: string,
  patch: Partial<Omit<Product, "id">>
): Product[] {
  return products.map((product) =>
    product.id === id ? { ...product, ...patch } : product
  );
}

export function removeProductItem(
  products: readonly Product[],
  id: string
): Product[] {
  return products.filter((product) => product.id !== id);
}
