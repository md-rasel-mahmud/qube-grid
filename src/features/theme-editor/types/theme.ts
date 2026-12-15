export type FontId =
  | "inter"
  | "playfair"
  | "dm-sans"
  | "space-grotesk"
  | "lora"
  | "outfit";

export interface FontOption {
  id: FontId;
  label: string;
  category: "Sans-serif" | "Serif" | "Geometric";
  cssVariable: string;
}

export type EditorTabId =
  | "general"
  | "header"
  | "hero"
  | "featuredProducts"
  | "footer";

export type ReorderableSectionId = "hero" | "featuredProducts";

export type PreviewMode = "desktop" | "mobile";

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: FontId;
}

export interface NavMenuItem {
  id: string;
  label: string;
  url: string;
}

export interface HeaderSettings {
  logoUrl: string;
  navigationItems: NavMenuItem[];
  showAnnouncementBar: boolean;
  announcementText: string;
}

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImageUrl: string;
  buttonText: string;
  buttonUrl: string;
}

export interface HeroSlide {
  id: string;
  timeLabel: string;
  title: string;
  subheading: string;
  imageUrl: string;
  price: number;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  displayCount: number;
  selectedProductIds: string[];
}

export type SocialPlatform =
  | "instagram"
  | "twitter"
  | "facebook"
  | "youtube"
  | "linkedin"
  | "tiktok";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  url: string;
}

export interface FooterSettings {
  description: string;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface ThemeConfig {
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
  sectionOrder: ReorderableSectionId[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  description: string;
  imageUrl: string;
}
