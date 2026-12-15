import type { FontOption, SocialPlatform } from "@/features/theme-editor/types/theme";

export const PREVIEW_MOBILE_WIDTH = 390;
export const HERO_AUTOPLAY_DELAY_MS = 4500;
export const MAX_UPLOAD_IMAGE_BYTES = 3 * 1024 * 1024; // 3 MB

export const PRIMARY_COLOR_PRESETS: readonly string[] = [
  "#be123c",
  "#5c2d16",
  "#166534",
  "#1e293b",
  "#1d4ed8",
  "#0f766e",
  "#7c2d12",
];

export const SECONDARY_COLOR_PRESETS: readonly string[] = [
  "#18181b",
  "#166534",
  "#0f766e",
  "#b45309",
  "#5c2d16",
  "#9f1239",
  "#334155",
];

export const SOCIAL_PLATFORM_IDS: readonly SocialPlatform[] = [
  "facebook",
  "instagram",
  "youtube",
  "twitter",
  "linkedin",
  "tiktok",
];

export const FONT_OPTIONS: readonly FontOption[] = [
  {
    id: "dm-sans",
    label: "DM Sans",
    category: "Sans-serif",
    cssVariable: "var(--font-dm-sans), system-ui, sans-serif",
  },
  {
    id: "inter",
    label: "Inter",
    category: "Sans-serif",
    cssVariable: "var(--font-sans), system-ui, sans-serif",
  },
  {
    id: "playfair",
    label: "Playfair Display",
    category: "Serif",
    cssVariable: "var(--font-playfair), Georgia, serif",
  },
  {
    id: "lora",
    label: "Lora",
    category: "Serif",
    cssVariable: "var(--font-lora), Georgia, serif",
  },
  {
    id: "space-grotesk",
    label: "Space Grotesk",
    category: "Geometric",
    cssVariable: "var(--font-space-grotesk), system-ui, sans-serif",
  },
  {
    id: "outfit",
    label: "Outfit",
    category: "Geometric",
    cssVariable: "var(--font-outfit), system-ui, sans-serif",
  },
];

export interface StaticHeroSlideConfig {
  id: string;
  slideKey: "slide2" | "slide3" | "slide4";
  imageUrl: string;
  price: number;
  buttonUrl: string;
}

export const HERO_SECONDARY_SLIDES: readonly StaticHeroSlideConfig[] = [
  {
    id: "hero-bij",
    slideKey: "slide2",
    imageUrl: "/assets/products/bij-gur.png",
    price: 450,
    buttonUrl: "#featured-products",
  },
  {
    id: "hero-patali",
    slideKey: "slide3",
    imageUrl: "/assets/products/patali-gur.png",
    price: 480,
    buttonUrl: "#featured-products",
  },
  {
    id: "hero-danadar",
    slideKey: "slide4",
    imageUrl: "/assets/products/danadar-gur.png",
    price: 460,
    buttonUrl: "#featured-products",
  },
];
