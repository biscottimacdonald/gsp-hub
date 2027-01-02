import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocaleProvider } from "@/components/LocaleProvider";
import { LOCALES, LOCALE_META, isLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { PUBLIC_SITE_URL, SITE_NAME } from "@/lib/site";
import "../globals.css";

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

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const messages = getMessages(lang);

  return {
    metadataBase: new URL(PUBLIC_SITE_URL),
    title: {
      default: messages.meta.defaultTitle,
      template: `%s · ${SITE_NAME}`,
    },
    description: messages.meta.siteDescription,
    openGraph: {
      title: SITE_NAME,
      description: messages.meta.siteDescription,
      siteName: SITE_NAME,
      type: "website",
      locale: LOCALE_META[lang].ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description: messages.meta.siteDescription,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messages = getMessages(lang);

  return (
    <html
      lang={LOCALE_META[lang].htmlLang}
      className={`${sourceSans.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-parchment text-ink">
        <LocaleProvider locale={lang} messages={messages}>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  );
}
