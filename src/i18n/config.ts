export const languages = ["es", "ca", "en"] as const;

export type Lang = (typeof languages)[number];

export const defaultLang: Lang = "es";

export const languageNames: Record<Lang, string> = {
  es: "Castellano",
  ca: "Català",
  en: "English",
};

export const languageShort: Record<Lang, string> = {
  es: "ES",
  ca: "CA",
  en: "EN",
};

export const htmlLang: Record<Lang, string> = {
  es: "es",
  ca: "ca",
  en: "en",
};

export const ogLocale: Record<Lang, string> = {
  es: "es_ES",
  ca: "ca_ES",
  en: "en_US",
};

export function isLang(value: string | undefined): value is Lang {
  return languages.includes(value as Lang);
}
