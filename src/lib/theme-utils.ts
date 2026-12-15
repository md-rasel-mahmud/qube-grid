import { FONT_OPTIONS } from "@/features/theme-editor/data/editorPresets";
import type { FontId } from "@/features/theme-editor/types/theme";

/**
 * Returns '#ffffff' or '#0f172a' based on relative luminance of a hex color
 * so text over user-customized primary/secondary colors stays legible.
 */
export function getContrastColor(hexColor: string): string {
  const clean = hexColor.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean) && !/^[0-9a-fA-F]{3}$/.test(clean)) {
    return "#ffffff";
  }

  const fullHex =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;

  const r = parseInt(fullHex.substring(0, 2), 16);
  const g = parseInt(fullHex.substring(2, 4), 16);
  const b = parseInt(fullHex.substring(4, 6), 16);

  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 155 ? "#0f172a" : "#ffffff";
}

export function getFontCssVariable(fontId: FontId): string {
  const match = FONT_OPTIONS.find((f) => f.id === fontId);
  return match ? match.cssVariable : FONT_OPTIONS[0].cssVariable;
}

/**
 * Formats numbers in Bangladeshi Taka (BDT) according to active language ('bn' -> ৳৪০০, 'en' -> ৳400)
 */
export function formatCurrency(amount: number, lang: string = "bn"): string {
  const locale = lang.startsWith("en") ? "en-BD" : "bn-BD";
  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(amount);
  return `৳${formatted}`;
}

export function formatNumber(
  value: number | string,
  lang: string = "bn"
): string {
  if (lang.startsWith("en")) {
    return String(value);
  }
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value).replace(/\d/g, (d) => bengaliDigits[Number(d)] ?? d);
}

/**
 * Maps the store name to its preview URL.
 * Defaults to https://www.serakhabar.com/ for Sera Khabar / সেরা খাবার.
 */
export function getStorePreviewUrl(name: string): string {
  const normalized = name.toLowerCase().trim();
  if (
    !normalized ||
    normalized === "সেরা খাবার" ||
    normalized === "sera khabar" ||
    normalized === "serakhabar"
  ) {
    return "https://www.serakhabar.com/";
  }
  const slug = normalized
    .replace(/[^a-z0-9]+/g, "")
    .replace(/^-+|-+$/g, "");
  return slug ? `https://www.${slug}.com/` : "https://www.serakhabar.com/";
}

export function createId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function deepEqual<T>(a: T, b: T): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
