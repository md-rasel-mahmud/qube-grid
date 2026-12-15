"use client";

import React, { useCallback, useEffect } from "react";
import {
  I18nextProvider,
  useTranslation as useReactI18next,
} from "react-i18next";
import {
  i18n,
  LANGUAGE_STORAGE_KEY,
  type InterpolationParams,
  type SupportedLanguage,
} from "@/lib/i18n/translate";
import {
  readStringStorage,
  writeStringStorage,
} from "@/lib/storage";

export type { SupportedLanguage };

/**
 * Provides BN/EN localization across the application via react-i18next
 * backed by local JSON dictionaries, persisted in localStorage.
 */
export function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const saved = readStringStorage(
      LANGUAGE_STORAGE_KEY
    ) as SupportedLanguage | null;
    if (saved === "bn" || saved === "en") {
      i18n.changeLanguage(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

/**
 * Facade over react-i18next exposing typed lang ('bn' | 'en'), setLang(),
 * and t(key, params) with automatic localStorage and <html lang> persistence.
 */
export function useTranslation() {
  const { t: rawT, i18n: instance } = useReactI18next();
  const lang: SupportedLanguage = instance.language.startsWith("en")
    ? "en"
    : "bn";

  const setLang = useCallback(
    (next: SupportedLanguage) => {
      instance.changeLanguage(next);
      document.documentElement.lang = next;
      writeStringStorage(LANGUAGE_STORAGE_KEY, next);
    },
    [instance]
  );

  const t = useCallback(
    (key: string, params?: InterpolationParams) =>
      params ? rawT(key, params) : rawT(key),
    [rawT]
  );

  return { t, lang, setLang };
}
