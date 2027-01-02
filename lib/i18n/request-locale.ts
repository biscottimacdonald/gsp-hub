import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n/config";

export function localeFromUnknown(value: unknown): Locale {
  return typeof value === "string" && isLocale(value) ? value : DEFAULT_LOCALE;
}
