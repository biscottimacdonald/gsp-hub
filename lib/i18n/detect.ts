import {
  DEFAULT_LOCALE,
  isLocale,
  type Locale,
} from "@/lib/i18n/config";

const BOT_PATTERN =
  /bot|crawler|spider|crawling|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|pinterest|redditbot|applebot|yandex|baiduspider|duckduckbot|semrush|ahrefs|mj12bot|dotbot|petalbot|bytespider|gptbot|chatgpt|claudebot|anthropic|google-inspectiontool|storebot|linkedinbot|whatsapp|telegrambot|discordbot|preview/i;

export function isCrawler(userAgent: string | null): boolean {
  if (!userAgent) return false;
  return BOT_PATTERN.test(userAgent);
}

type LanguagePreference = {
  tag: string;
  quality: number;
};

function parseAcceptLanguage(header: string): LanguagePreference[] {
  return header
    .split(",")
    .map((part) => {
      const [rawTag, ...params] = part.trim().split(";");
      const tag = rawTag?.trim().toLowerCase() ?? "";
      const qParam = params.find((param) => param.trim().startsWith("q="));
      const quality = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
      return {
        tag,
        quality: Number.isFinite(quality) ? quality : 0,
      };
    })
    .filter((item) => item.tag && item.quality > 0)
    .sort((a, b) => b.quality - a.quality);
}

export function localeFromLanguageTag(tag: string): Locale | null {
  const primary = tag.split("-")[0] ?? "";
  return isLocale(primary) ? primary : null;
}

/**
 * Returns the visitor's top supported language from Accept-Language.
 * Unsupported languages are skipped so a French speaker with `fr,en` maps to fr,
 * while `en,fr` stays English. Missing or empty headers return null.
 */
export function detectLocaleFromAcceptLanguage(
  header: string | null,
): Locale | null {
  if (!header?.trim()) return null;

  for (const preference of parseAcceptLanguage(header)) {
    if (preference.tag === "*") continue;
    const locale = localeFromLanguageTag(preference.tag);
    if (locale) return locale;
  }

  return null;
}

export function shouldAutoRedirectToLocale(locale: Locale | null): locale is Exclude<
  Locale,
  typeof DEFAULT_LOCALE
> {
  return Boolean(locale && locale !== DEFAULT_LOCALE);
}
