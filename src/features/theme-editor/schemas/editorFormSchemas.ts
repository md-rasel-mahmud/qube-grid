import {
  FONT_OPTIONS,
  PRIMARY_COLOR_PRESETS,
  SECONDARY_COLOR_PRESETS,
} from "@/features/theme-editor/data/editorPresets";
import type { FormFieldSchema } from "@/features/theme-editor/types/form";
import type {
  FeaturedProductsSettings,
  FooterSettings,
  GeneralSettings,
  HeaderSettings,
  HeroSettings,
  HeroSlide,
  Product,
} from "@/features/theme-editor/types/theme";

type TranslateFn = (key: string) => string;

/**
 * Pure schema builders for DynamicFormRenderer across all five customization tabs.
 */

export function buildGeneralFields(
  t: TranslateFn
): FormFieldSchema<GeneralSettings & Record<string, unknown>>[] {
  return [
    {
      key: "storeName",
      label: t("fields.general.storeName.label"),
      type: "text",
      placeholder: t("fields.general.storeName.placeholder"),
      description: t("fields.general.storeName.description"),
    },
    {
      key: "primaryColor",
      label: t("fields.general.primaryColor.label"),
      type: "color",
      description: t("fields.general.primaryColor.description"),
      presets: [...PRIMARY_COLOR_PRESETS],
    },
    {
      key: "secondaryColor",
      label: t("fields.general.secondaryColor.label"),
      type: "color",
      description: t("fields.general.secondaryColor.description"),
      presets: [...SECONDARY_COLOR_PRESETS],
    },
    {
      key: "fontFamily",
      label: t("fields.general.fontFamily.label"),
      type: "select",
      description: t("fields.general.fontFamily.description"),
      options: FONT_OPTIONS.map((font) => ({
        label: `${font.label} (${font.category})`,
        value: font.id,
      })),
    },
  ];
}

export function buildHeaderFields(
  t: TranslateFn,
  showAnnouncementBar: boolean
): FormFieldSchema<HeaderSettings & Record<string, unknown>>[] {
  const fields: FormFieldSchema<HeaderSettings & Record<string, unknown>>[] = [
    {
      key: "logoUrl",
      label: t("fields.header.logoUrl.label"),
      type: "image",
      placeholder: t("fields.header.logoUrl.placeholder"),
      description: t("fields.header.logoUrl.description"),
    },
    {
      key: "showAnnouncementBar",
      label: t("fields.header.showAnnouncementBar.label"),
      type: "switch",
      description: t("fields.header.showAnnouncementBar.description"),
    },
    {
      key: "announcementText",
      label: t("fields.header.announcementText.label"),
      type: "text",
      placeholder: t("fields.header.announcementText.placeholder"),
    },
  ];

  return showAnnouncementBar
    ? fields
    : fields.filter((field) => field.key !== "announcementText");
}

export function buildHeroSectionToggleFields(
  t: TranslateFn
): FormFieldSchema<Pick<HeroSettings, "enabled"> & Record<string, unknown>>[] {
  return [
    {
      key: "enabled",
      label: t("fields.hero.enabled.label"),
      type: "switch",
      description: t("fields.hero.enabled.description"),
    },
  ];
}

export function buildHeroSlideFields(
  t: TranslateFn
): FormFieldSchema<HeroSlide & Record<string, unknown>>[] {
  return [
    {
      key: "timeLabel",
      label: t("fields.hero.timeLabel.label"),
      type: "text",
      placeholder: t("fields.hero.timeLabel.placeholder"),
    },
    {
      key: "title",
      label: t("fields.hero.heading.label"),
      type: "text",
      placeholder: t("fields.hero.heading.placeholder"),
    },
    {
      key: "subheading",
      label: t("fields.hero.subheading.label"),
      type: "textarea",
      placeholder: t("fields.hero.subheading.placeholder"),
    },
    {
      key: "price",
      label: t("fields.hero.price.label"),
      type: "currency",
      min: 0,
      placeholder: t("fields.hero.price.placeholder"),
    },
    {
      key: "imageUrl",
      label: t("fields.hero.backgroundImageUrl.label"),
      type: "image",
      placeholder: t("fields.hero.backgroundImageUrl.placeholder"),
      description: t("fields.hero.backgroundImageUrl.description"),
    },
    {
      key: "buttonText",
      label: t("fields.hero.buttonText.label"),
      type: "text",
      placeholder: t("fields.hero.buttonText.placeholder"),
    },
    {
      key: "buttonUrl",
      label: t("fields.hero.buttonUrl.label"),
      type: "text",
      placeholder: t("fields.hero.buttonUrl.placeholder"),
    },
  ];
}

export function buildFeaturedProductsFields(
  t: TranslateFn,
  maxProducts: number
): FormFieldSchema<FeaturedProductsSettings & Record<string, unknown>>[] {
  return [
    {
      key: "enabled",
      label: t("fields.featuredProducts.enabled.label"),
      type: "switch",
      description: t("fields.featuredProducts.enabled.description"),
    },
    {
      key: "heading",
      label: t("fields.featuredProducts.heading.label"),
      type: "text",
      placeholder: t("fields.featuredProducts.heading.placeholder"),
    },
    {
      key: "displayCount",
      label: t("fields.featuredProducts.displayCount.label"),
      type: "number",
      min: 1,
      max: maxProducts,
      step: 1,
      description: t("fields.featuredProducts.displayCount.description"),
    },
  ];
}

export function buildProductFields(
  t: TranslateFn
): FormFieldSchema<Product & Record<string, unknown>>[] {
  return [
    {
      key: "name",
      label: t("fields.featuredProducts.productName.label"),
      type: "text",
      placeholder: t("fields.featuredProducts.productName.placeholder"),
    },
    {
      key: "category",
      label: t("fields.featuredProducts.productCategory.label"),
      type: "text",
      placeholder: t("fields.featuredProducts.productCategory.placeholder"),
    },
    {
      key: "badge",
      label: t("fields.featuredProducts.productBadge.label"),
      type: "text",
      placeholder: t("fields.featuredProducts.productBadge.placeholder"),
    },
    {
      key: "price",
      label: t("fields.featuredProducts.productPrice.label"),
      type: "currency",
      min: 0,
      placeholder: t("fields.featuredProducts.productPrice.placeholder"),
    },
    {
      key: "originalPrice",
      label: t("fields.featuredProducts.productOriginalPrice.label"),
      type: "currency",
      min: 0,
      placeholder: t("fields.featuredProducts.productOriginalPrice.placeholder"),
    },
    {
      key: "imageUrl",
      label: t("fields.featuredProducts.productImage.label"),
      type: "image",
      placeholder: t("fields.featuredProducts.productImage.placeholder"),
    },
    {
      key: "description",
      label: t("fields.featuredProducts.productDescription.label"),
      type: "textarea",
      placeholder: t("fields.featuredProducts.productDescription.placeholder"),
    },
  ];
}

export function buildFooterFields(
  t: TranslateFn
): FormFieldSchema<FooterSettings & Record<string, unknown>>[] {
  return [
    {
      key: "description",
      label: t("fields.footer.description.label"),
      type: "textarea",
      placeholder: t("fields.footer.description.placeholder"),
    },
    {
      key: "copyrightText",
      label: t("fields.footer.copyrightText.label"),
      type: "text",
      placeholder: t("fields.footer.copyrightText.placeholder"),
    },
  ];
}
