import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/react";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocaleLink } from "@/components/LocaleLink";
import { LocaleProvider } from "@/components/LocaleProvider";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  isLocale,
  type Locale,
} from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import "./globals.css";

export const instant = false;

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

async function requestLocale(): Promise<Locale> {
  const headerLocale = (await headers()).get("x-gsp-locale");
  return headerLocale && isLocale(headerLocale) ? headerLocale : DEFAULT_LOCALE;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await requestLocale();
  const messages = getMessages(locale);
  return {
    title: messages.notFound.title,
    description: messages.notFound.body,
    robots: { index: false, follow: false },
  };
}

export default async function GlobalNotFound() {
  const locale = await requestLocale();
  const messages = getMessages(locale);

  return (
    <html
      lang={LOCALE_META[locale].htmlLang}
      className={`${sourceSans.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-parchment text-ink">
        <LocaleProvider locale={locale} messages={messages}>
          <Header />
          <div className="flex-1">
            <Container className="py-20">
              <h1 className="font-display text-4xl text-forest">
                {messages.notFound.title}
              </h1>
              <p className="mt-3 max-w-xl text-muted">{messages.notFound.body}</p>
              <div className="mt-6 flex gap-3">
                <LocaleLink
                  href="/directory"
                  className="rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment"
                >
                  {messages.notFound.directory}
                </LocaleLink>
                <LocaleLink
                  href="/guides"
                  className="rounded-md border border-stone-border px-4 py-2 text-sm font-semibold text-forest"
                >
                  {messages.notFound.guides}
                </LocaleLink>
              </div>
            </Container>
          </div>
          <Footer />
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  );
}
