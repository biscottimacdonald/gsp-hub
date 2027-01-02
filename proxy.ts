import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  isLocale,
  isPrefixedLocale,
  type Locale,
} from "@/lib/i18n/config";
import {
  detectLocaleFromAcceptLanguage,
  isCrawler,
  shouldAutoRedirectToLocale,
} from "@/lib/i18n/detect";
import { localePath, stripLocalePrefix } from "@/lib/i18n/paths";
import { HANDS_ON_REVIEWS_ENABLED } from "@/lib/hands-on-reviews";
import { MERCH_ENABLED } from "@/lib/merch";

function withLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: LOCALE_COOKIE_MAX_AGE,
    sameSite: "lax",
  });
  return response;
}

function redirectTo(request: NextRequest, pathname: string, status = 307) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url, status);
}

function isMerchPath(pathname: string) {
  return pathname === "/merch" || pathname.startsWith("/merch/");
}

function isHandsOnReviewPath(pathname: string) {
  return pathname.startsWith("/reviews/") && pathname !== "/reviews/methodology";
}

function withLocaleHeaders(request: NextRequest, locale: Locale) {
  const headers = new Headers(request.headers);
  headers.set("x-gsp-locale", locale);
  return headers;
}

function nextWithLocale(request: NextRequest, locale: Locale) {
  return NextResponse.next({
    request: { headers: withLocaleHeaders(request, locale) },
  });
}

function rewriteWithLocale(request: NextRequest, pathname: string, locale: Locale) {
  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname = pathname;
  return NextResponse.rewrite(rewriteUrl, {
    request: { headers: withLocaleHeaders(request, locale) },
  });
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const stripped = stripLocalePrefix(pathname);
  const cookieValue = request.cookies.get(LOCALE_COOKIE)?.value;
  const cookieLocale = cookieValue && isLocale(cookieValue) ? cookieValue : null;

  if (stripped.locale === DEFAULT_LOCALE) {
    return redirectTo(request, localePath(DEFAULT_LOCALE, stripped.pathname), 308);
  }

  const pathLocale = stripped.locale && isPrefixedLocale(stripped.locale)
    ? stripped.locale
    : DEFAULT_LOCALE;
  const barePath = stripped.locale ? stripped.pathname : pathname;

  if (!MERCH_ENABLED && isMerchPath(barePath)) {
    return redirectTo(request, localePath(pathLocale, "/"));
  }

  if (
    !HANDS_ON_REVIEWS_ENABLED &&
    isHandsOnReviewPath(barePath) &&
    request.nextUrl.searchParams.get("handsOn") === "1"
  ) {
    return redirectTo(request, localePath(pathLocale, "/reviews"));
  }

  if (stripped.locale && isPrefixedLocale(stripped.locale)) {
    return nextWithLocale(request, stripped.locale);
  }

  if (cookieLocale && cookieLocale !== DEFAULT_LOCALE) {
    return withLocaleCookie(
      redirectTo(request, localePath(cookieLocale, barePath)),
      cookieLocale,
    );
  }

  if (cookieLocale === DEFAULT_LOCALE) {
    const rewritePath = localePath("en", barePath) === "/" ? "/en" : `/en${barePath}`;
    return rewriteWithLocale(request, rewritePath, DEFAULT_LOCALE);
  }

  const userAgent = request.headers.get("user-agent");
  const acceptLanguage = request.headers.get("accept-language");
  const detected = detectLocaleFromAcceptLanguage(acceptLanguage);

  if (
    !isCrawler(userAgent) &&
    acceptLanguage &&
    shouldAutoRedirectToLocale(detected)
  ) {
    return withLocaleCookie(
      redirectTo(request, localePath(detected, barePath)),
      detected,
    );
  }

  const rewritePath = barePath === "/" ? "/en" : `/en${barePath}`;
  return rewriteWithLocale(request, rewritePath, DEFAULT_LOCALE);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
