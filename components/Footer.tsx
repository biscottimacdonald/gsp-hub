"use client";

import Image from "next/image";
import { LocaleLink } from "@/components/LocaleLink";
import { NewsletterForm } from "@/components/NewsletterForm";
import { useLocale } from "@/components/LocaleProvider";
import { interpolate } from "@/lib/i18n/messages";
import { getNavLinks } from "@/lib/merch";
import { SITE_NAME } from "@/lib/site";

export function Footer() {
  const { messages } = useLocale();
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
    <footer className="mt-16 border-t border-stone-border bg-forest text-parchment">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-parchment">
              <Image
                src="/gsp-hub-logo.png"
                alt={messages.common.emblemAlt}
                width={56}
                height={56}
                className="h-14 w-14 object-contain"
              />
            </span>
            <p className="font-display text-2xl">{SITE_NAME}</p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-stone">
            {messages.footer.blurb}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-stone">
            {messages.footer.explore}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <LocaleLink href="/owners" className="hover:underline">
                {messages.footer.owners}
              </LocaleLink>
            </li>
            <li>
              <LocaleLink href="/field" className="hover:underline">
                {messages.footer.field}
              </LocaleLink>
            </li>
            {getNavLinks().map((link) => (
              <li key={link.href}>
                <LocaleLink href={link.href} className="hover:underline">
                  {labels[link.href] ?? link.label}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-stone">
            {messages.footer.fieldNotes}
          </p>
          <p className="mt-3 text-sm text-stone">
            {messages.footer.fieldNotesBlurb}
          </p>
          <div className="mt-4 rounded-lg bg-white p-3 text-ink">
            <NewsletterForm source="footer" compact />
          </div>
        </div>
      </div>
      <div className="border-t border-forest-mid">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-stone sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>{interpolate(messages.footer.copyright, { site: SITE_NAME })}</p>
          <p>
            {messages.footer.affiliate}{" "}
            <LocaleLink href="/about" className="underline">
              {messages.footer.editorial}
            </LocaleLink>
            .{" "}
            <LocaleLink href="/privacy" className="underline">
              {messages.footer.privacy}
            </LocaleLink>
            {" · "}
            <LocaleLink href="/terms" className="underline">
              {messages.footer.terms}
            </LocaleLink>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
