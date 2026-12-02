export const LANGUAGES = ["en", "vi"] as const;

export type Language = (typeof LANGUAGES)[number];

export type LocalizedText = Record<Language, string>;

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && (LANGUAGES as readonly string[]).includes(value);
}

export function localize(text: LocalizedText, language: Language): string {
  return text[language];
}
