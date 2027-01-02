import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { DirectoryCard } from "@/components/DirectoryCard";
import { DirectoryUsNote } from "@/components/LegalNotice";
import { LocaleLink } from "@/components/LocaleLink";
import { getDirectoryEntriesByAudience, getGuidesByAudience } from "@/lib/content";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { locale, messages } = await resolveLocale(params);
  return localizedMetadata({
    locale,
    path: "/field",
    title: messages.field.title,
    description: messages.field.description,
    openGraphTitle: messages.field.ogTitle,
  });
}

export default async function FieldPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { locale, messages } = await resolveLocale(params);
  const [guides, entries] = await Promise.all([
    getGuidesByAudience("field", locale),
    getDirectoryEntriesByAudience("field"),
  ]);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.field.eyebrow}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.field.heading}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          {messages.field.intro}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <LocaleLink
            href="/guides"
            className="inline-flex justify-center rounded-md bg-rust px-5 py-3 text-sm font-semibold text-white"
          >
            {messages.field.browseGuides}
          </LocaleLink>
          <LocaleLink
            href="/directory"
            className="inline-flex justify-center rounded-md border border-stone-border px-5 py-3 text-sm font-semibold text-forest"
          >
            {messages.field.browseDirectory}
          </LocaleLink>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-3xl text-forest">{messages.field.guidesTitle}</h2>
          <p className="mt-2 text-muted">
            {messages.field.guidesBody}
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {guides.map((guide) => (
              <LocaleLink
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="rounded-xl border border-stone-border bg-white p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                  {messages.guides.categories[
                    guide.category as keyof typeof messages.guides.categories
                  ] ?? guide.category}
                </p>
                <h3 className="mt-2 font-display text-2xl text-forest">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {guide.description}
                </p>
              </LocaleLink>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl text-forest">{messages.field.resourcesTitle}</h2>
          <p className="mt-2 text-muted">
            {messages.field.resourcesBody}
          </p>
          {locale !== "en" ? <DirectoryUsNote messages={messages} /> : null}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {entries.map((entry) => (
              <DirectoryCard
                key={`${entry.category}-${entry.slug}`}
                entry={entry}
              />
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
