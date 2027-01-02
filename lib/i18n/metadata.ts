import type { Metadata } from "next";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_META,
  type Locale,
} from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";
import { PUBLIC_SITE_URL, SITE_NAME } from "@/lib/site";

export function absoluteLocaleUrl(locale: Locale, path: string): string {
  const localized = localePath(locale, path);
  if (localized === "/") return PUBLIC_SITE_URL;
  return `${PUBLIC_SITE_URL}${localized}`;
}

export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {
    "x-default": absoluteLocaleUrl(DEFAULT_LOCALE, path),
  };

  for (const locale of LOCALES) {
    languages[LOCALE_META[locale].hreflang] = absoluteLocaleUrl(locale, path);
  }

  return languages;
}

export function localizedMetadata({
  locale,
  path,
  title,
  description,
  openGraphTitle,
  type = "website",
  robots,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  openGraphTitle?: string;
  type?: "website" | "article";
  robots?: Metadata["robots"];
}): Metadata {
  const canonical = absoluteLocaleUrl(locale, path);
  const ogTitle = openGraphTitle ?? `${title} · ${SITE_NAME}`;

  return {
    title,
    description,
    robots,
    alternates: {
      canonical,
      languages: languageAlternates(path),
    },
    openGraph: {
      title: ogTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type,
      locale: LOCALE_META[locale].ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
    },
  };
}
