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
    path: "/owners",
    title: messages.owners.title,
    description: messages.owners.description,
    openGraphTitle: messages.owners.ogTitle,
  });
}

export default async function OwnersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { locale, messages } = await resolveLocale(params);
  const [guides, entries] = await Promise.all([
    getGuidesByAudience("owners", locale),
    getDirectoryEntriesByAudience("owners"),
  ]);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.owners.eyebrow}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.owners.heading}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          {messages.owners.intro}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <LocaleLink
            href="/guides"
            className="inline-flex justify-center rounded-md bg-rust px-5 py-3 text-sm font-semibold text-white"
          >
            {messages.owners.browseGuides}
          </LocaleLink>
          <LocaleLink
            href="/directory"
            className="inline-flex justify-center rounded-md border border-stone-border px-5 py-3 text-sm font-semibold text-forest"
          >
            {messages.owners.browseDirectory}
          </LocaleLink>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-3xl text-forest">{messages.owners.guidesTitle}</h2>
          <p className="mt-2 text-muted">
            {messages.owners.guidesBody}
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
          <h2 className="font-display text-3xl text-forest">{messages.owners.resourcesTitle}</h2>
          <p className="mt-2 text-muted">
            {messages.owners.resourcesBody}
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
