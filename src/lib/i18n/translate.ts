import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import bn from "@/lib/i18n/locales/bn.json";
import en from "@/lib/i18n/locales/en.json";

export const LANGUAGE_STORAGE_KEY = "qubegrid-language";

export type SupportedLanguage = "bn" | "en";
export type InterpolationParams = Record<string, string | number>;

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      bn: { translation: bn },
      en: { translation: en },
    },
    lng: "bn",
    interpolation: {
      escapeValue: false,
    },
    returnEmptyString: false,
  });
}

/**
 * Resolves a translation key for a specific locale ('bn' | 'en') via i18next
 * outside React components (e.g. default theme factory).
 */
export function translate(
  lang: SupportedLanguage,
  key: string,
  params?: InterpolationParams
): string {
  const fixedT = i18n.getFixedT(lang);
  return params ? fixedT(key, params) : fixedT(key);
}

export { i18n };
