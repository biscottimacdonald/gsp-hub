"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { LocaleLink } from "@/components/LocaleLink";
import { useLocale } from "@/components/LocaleProvider";
import { getNavLinks } from "@/lib/merch";
import { SITE_NAME } from "@/lib/site";
import { stripLocalePrefix } from "@/lib/i18n/paths";

export function Header() {
  const pathname = usePathname();
  const { messages } = useLocale();
  const [open, setOpen] = useState(false);
  const navLinks = getNavLinks();
  const { pathname: barePath } = stripLocalePrefix(pathname);
  const labels: Record<string, string> = {
    "/directory": messages.nav.directory,
    "/guides": messages.nav.guides,
    "/reviews": messages.nav.reviews,
    "/community": messages.nav.community,
    "/merch": messages.nav.merch,
    "/newsletter": messages.nav.newsletter,
    "/about": messages.nav.about,
    "/contact": messages.nav.contact,
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-border bg-parchment/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6 sm:py-2.5">
        <LocaleLink
          href="/"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/gsp-hub-logo.png"
            alt={messages.common.emblemAlt}
            width={64}
            height={64}
            className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
            preload
          />
          <span className="truncate font-display text-xl text-forest">{SITE_NAME}</span>
        </LocaleLink>

        <nav className="hidden shrink-0 items-center gap-4 lg:gap-6 md:flex" aria-label={messages.nav.primary}>
          {navLinks.map((link) => {
            const active =
              barePath === link.href || barePath.startsWith(`${link.href}/`);
            return (
              <LocaleLink
                key={link.href}
                href={link.href}
                className={`text-sm ${
                  active ? "font-semibold text-forest" : "text-muted hover:text-forest"
                }`}
              >
                {labels[link.href] ?? link.label}
              </LocaleLink>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher compact />
          <button
            type="button"
            className="inline-flex shrink-0 items-center rounded-md border border-stone-border px-3 py-2 text-sm text-forest md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? messages.nav.close : messages.nav.menu}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-stone-border bg-parchment px-4 py-4 md:hidden"
          aria-label={messages.nav.mobile}
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <LocaleLink
                  href={link.href}
                  className="block py-1 text-base text-forest"
                  onClick={() => setOpen(false)}
                >
                  {labels[link.href] ?? link.label}
                </LocaleLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-stone-border pt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
              {messages.nav.language}
            </p>
            <LanguageSwitcher />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
