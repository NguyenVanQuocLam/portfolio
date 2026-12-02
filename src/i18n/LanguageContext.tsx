import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { I18nContext } from "./context";
import type { I18nContextValue, InterpolationValues } from "./context";
import { isLanguage } from "./language";
import type { Language, LocalizedText } from "./language";
import { metadata, translations } from "./translations";
import type { TranslationKey } from "./translations";

const STORAGE_KEY = "portfolio-language";

function readStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : "en";
  } catch {
    return "en";
  }
}

function interpolate(template: string, values?: InterpolationValues): string {
  if (!values) return template;

  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

function setMetaContent(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) element.content = content;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readStoredLanguage);

  useEffect(() => {
    const page = metadata[language];

    document.documentElement.lang = language;
    document.title = page.title;
    setMetaContent('meta[name="description"]', page.description);
    setMetaContent('meta[property="og:title"]', page.ogTitle);
    setMetaContent('meta[property="og:description"]', page.ogDescription);
    setMetaContent('meta[property="og:locale"]', page.ogLocale);
    setMetaContent('meta[name="twitter:title"]', page.twitterTitle);
    setMetaContent('meta[name="twitter:description"]', page.twitterDescription);

    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage may be unavailable in private browsing modes.
    }
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
  }, []);

  const t = useCallback(
    (key: TranslationKey, values?: InterpolationValues) =>
      interpolate(translations[language][key], values),
    [language],
  );

  const l = useCallback(
    (text: LocalizedText) => text[language],
    [language],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ language, setLanguage, t, l }),
    [language, setLanguage, t, l],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
