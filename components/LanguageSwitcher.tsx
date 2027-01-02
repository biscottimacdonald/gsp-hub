"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import {
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_META,
  type Locale,
} from "@/lib/i18n/config";
import { interpolate } from "@/lib/i18n/messages";
import { localePath, stripLocalePrefix } from "@/lib/i18n/paths";

function setLocaleCookie(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, messages } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const current = LOCALE_META[locale];

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  async function choose(nextLocale: Locale) {
    setLocaleCookie(nextLocale);
    setOpen(false);
    if (nextLocale === locale) return;

    const { pathname: bare } = stripLocalePrefix(pathname);
    let destination = localePath(nextLocale, bare);

    const guideMatch = bare.match(/^\/guides\/([^/]+)$/);
    const reviewMatch = bare.match(/^\/reviews\/([^/]+)$/);
    if (guideMatch || (reviewMatch && reviewMatch[1] !== "methodology")) {
      try {
        const kind = guideMatch ? "guide" : "review";
        const slug = (guideMatch ?? reviewMatch)?.[1] ?? "";
        const response = await fetch(
          `/api/locale-available?kind=${kind}&slug=${encodeURIComponent(slug)}&locale=${nextLocale}`,
        );
        const data = (await response.json()) as { available?: boolean };
        if (!data.available) {
          destination = localePath(nextLocale, "/");
        }
      } catch {
        destination = localePath(nextLocale, "/");
      }
    }

    router.push(destination);
    router.refresh();
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="inline-flex items-center gap-1.5 rounded-md border border-stone-border bg-white px-2 py-1.5 text-xs font-semibold text-forest hover:border-forest"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={interpolate(messages.nav.currentLanguage, {
          language: current.nativeName,
        })}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">{current.flag}</span>
        <span>{current.code}</span>
        <span className="sr-only">{messages.nav.chooseLanguage}</span>
      </button>
      {open ? (
        <ul
          id={menuId}
          role="listbox"
          aria-label={messages.nav.language}
          className={`absolute z-50 mt-2 min-w-40 rounded-md border border-stone-border bg-white py-1 shadow-md ${
            compact ? "right-0" : "left-0"
          }`}
        >
          {LOCALES.map((item) => {
            const meta = LOCALE_META[item];
            const selected = item === locale;
            return (
              <li key={item} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm ${
                    selected
                      ? "bg-stone font-semibold text-forest"
                      : "text-ink hover:bg-parchment"
                  }`}
                  onClick={() => void choose(item)}
                >
                  <span aria-hidden="true">{meta.flag}</span>
                  <span>{meta.code}</span>
                  <span className="text-muted">{meta.nativeName}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
