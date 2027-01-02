import {
  DEFAULT_LOCALE,
  isLocale,
  isPrefixedLocale,
  type Locale,
} from "@/lib/i18n/config";

export function stripLocalePrefix(pathname: string): {
  locale: Locale | null;
  pathname: string;
} {
  const segments = pathname.split("/");
  const maybeLocale = segments[1] ?? "";

  if (isPrefixedLocale(maybeLocale) || maybeLocale === DEFAULT_LOCALE) {
    const rest = `/${segments.slice(2).join("/")}`.replace(/\/$/, "") || "/";
    return {
      locale: maybeLocale as Locale,
      pathname: rest === "" ? "/" : rest,
    };
  }

  return { locale: null, pathname: pathname || "/" };
}

export function localePath(locale: Locale, path: string): string {
  const normalized =
    !path || path === "/"
      ? "/"
      : path.startsWith("/")
        ? path
        : `/${path}`;

  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }

  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function localeFromPathname(pathname: string): Locale {
  const { locale } = stripLocalePrefix(pathname);
  return locale && isLocale(locale) ? locale : DEFAULT_LOCALE;
}

export function switchLocalePath(
  pathname: string,
  nextLocale: Locale,
): string {
  const { pathname: bare } = stripLocalePrefix(pathname);
  return localePath(nextLocale, bare);
}
