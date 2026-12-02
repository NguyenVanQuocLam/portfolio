import { createContext, useContext } from "react";
import type { Language, LocalizedText } from "./language";
import type { TranslationKey } from "./translations";

export type InterpolationValues = Record<string, string | number>;

export type I18nContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey, values?: InterpolationValues) => string;
  l: (text: LocalizedText) => string;
};

export const I18nContext = createContext<I18nContextValue | null>(null);

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used inside LanguageProvider");
  }
  return context;
}
