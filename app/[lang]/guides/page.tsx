import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { GuidesExplorer } from "@/components/GuidesExplorer";
import { LocaleLink } from "@/components/LocaleLink";
import { getGuides } from "@/lib/content";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";
import { MERCH_ENABLED } from "@/lib/merch";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { locale, messages } = await resolveLocale(params);
  return localizedMetadata({
    locale,
    path: "/guides",
    title: messages.guides.title,
    description: messages.guides.description,
    openGraphTitle: messages.guides.ogTitle,
  });
}

export default async function GuidesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { locale, messages } = await resolveLocale(params);
  const guides = await getGuides(locale);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.guides.title}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.guides.heading}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          {messages.guides.intro}
        </p>
        <div className="mt-8">
          <GuidesExplorer guides={guides} />
        </div>
        {MERCH_ENABLED ? (
          <p className="mt-8 text-sm text-muted">
            {messages.guides.printable}{" "}
            <LocaleLink href="/merch#digital-products" className="text-forest underline">
              {messages.guides.digitalProducts}
            </LocaleLink>
            .
          </p>
        ) : null}
      </Container>
    </main>
  );
}
