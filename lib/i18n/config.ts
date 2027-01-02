export const LOCALES = ["en", "de", "fr", "es", "it"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const PREFIXED_LOCALES = ["de", "fr", "es", "it"] as const;

export type PrefixedLocale = (typeof PREFIXED_LOCALES)[number];

export const LOCALE_COOKIE = "NEXT_LOCALE";

export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const LOCALE_META: Record<
  Locale,
  {
    code: string;
    nativeName: string;
    englishName: string;
    flag: string;
    htmlLang: string;
    ogLocale: string;
    hreflang: string;
  }
> = {
  en: {
    code: "EN",
    nativeName: "English",
    englishName: "English",
    flag: "🇺🇸",
    htmlLang: "en",
    ogLocale: "en_US",
    hreflang: "en",
  },
  de: {
    code: "DE",
    nativeName: "Deutsch",
    englishName: "German",
    flag: "🇩🇪",
    htmlLang: "de",
    ogLocale: "de_DE",
    hreflang: "de",
  },
  fr: {
    code: "FR",
    nativeName: "Français",
    englishName: "French",
    flag: "🇫🇷",
    htmlLang: "fr",
    ogLocale: "fr_FR",
    hreflang: "fr",
  },
  es: {
    code: "ES",
    nativeName: "Español",
    englishName: "Spanish",
    flag: "🇪🇸",
    htmlLang: "es",
    ogLocale: "es_ES",
    hreflang: "es",
  },
  it: {
    code: "IT",
    nativeName: "Italiano",
    englishName: "Italian",
    flag: "🇮🇹",
    htmlLang: "it",
    ogLocale: "it_IT",
    hreflang: "it",
  },
};

export const BREED_NAMES: Record<Locale, string> = {
  en: "German Shorthaired Pointer",
  de: "Deutsch Kurzhaar",
  fr: "Braque allemand à poil court",
  es: "Braco alemán de pelo corto",
  it: "Bracco tedesco a pelo corto",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isPrefixedLocale(value: string): value is PrefixedLocale {
  return (PREFIXED_LOCALES as readonly string[]).includes(value);
}
