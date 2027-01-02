import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AffiliateBanner } from "@/components/AffiliateBanner";
import { AudienceBadge } from "@/components/AudienceBadge";
import { Container } from "@/components/Container";
import { DirectoryUsNote } from "@/components/LegalNotice";
import { LocaleLink } from "@/components/LocaleLink";
import { PlaceholderBadge } from "@/components/PlaceholderBadge";
import { getDirectoryEntries, getDirectoryEntry } from "@/lib/content";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";
import { isDirectoryCategory } from "@/lib/site";

export async function generateStaticParams() {
  const entries = await getDirectoryEntries();
  return entries.map((entry) => ({
    category: entry.category,
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; category: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, category, slug } = await params;
  const { locale, messages } = await resolveLocale(Promise.resolve({ lang }));
  if (!isDirectoryCategory(category)) return { title: messages.directory.listingFallback };
  const entry = await getDirectoryEntry(category, slug);
  if (!entry) return { title: messages.directory.listingFallback };
  return localizedMetadata({
    locale,
    path: `/directory/${category}/${slug}`,
    title: entry.title,
    description: entry.summary,
  });
}

export default async function DirectoryListingPage({
  params,
}: {
  params: Promise<{ lang: string; category: string; slug: string }>;
}) {
  const { lang, category, slug } = await params;
  const { locale, messages } = await resolveLocale(Promise.resolve({ lang }));
  if (!isDirectoryCategory(category)) notFound();

  const entry = await getDirectoryEntry(category, slug);
  if (!entry) notFound();

  const meta = messages.directory.category[category];
  const outbound = entry.affiliateUrl || entry.website;

  return (
    <main>
      <Container className="py-12">
        <p className="text-sm text-muted">
          <LocaleLink href="/directory" className="hover:underline">
            {messages.directory.title}
          </LocaleLink>
          {" / "}
          <LocaleLink href={`/directory/${category}`} className="hover:underline">
            {meta.name}
          </LocaleLink>
        </p>
        {locale !== "en" ? <DirectoryUsNote messages={messages} /> : null}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {entry.region ? (
            <span className="text-xs uppercase tracking-wide text-rust">
              {messages.directory.regions[entry.region]}
            </span>
          ) : null}
          <AudienceBadge audience={entry.audience} />
          {entry.isPlaceholder ? <PlaceholderBadge /> : null}
        </div>
        <h1 className="mt-3 font-display text-4xl text-forest">{entry.title}</h1>
        <p className="mt-3 max-w-3xl text-lg text-muted">{entry.summary}</p>

        {entry.isPlaceholder ? (
          <p className="mt-4 rounded-lg border border-stone-border bg-stone px-4 py-3 text-sm text-muted">
            {messages.common.placeholderNote}
          </p>
        ) : null}

        {category === "gear-supplies" ? (
          <div className="mt-6">
            <AffiliateBanner />
          </div>
        ) : null}

        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          {entry.location ? (
            <div>
              <dt className="font-semibold text-forest">{messages.common.location}</dt>
              <dd className="text-muted">{entry.location}</dd>
            </div>
          ) : null}
          {entry.bestFor ? (
            <div>
              <dt className="font-semibold text-forest">{messages.common.bestFor}</dt>
              <dd className="text-muted">{entry.bestFor}</dd>
            </div>
          ) : null}
          {entry.priceRange ? (
            <div>
              <dt className="font-semibold text-forest">{messages.common.priceRange}</dt>
              <dd className="text-muted">{entry.priceRange}</dd>
            </div>
          ) : null}
        </dl>

        {outbound && !entry.isPlaceholder ? (
          <p className="mt-6">
            <a
              href={outbound}
              className="inline-flex rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment"
              rel={entry.affiliateUrl ? "sponsored noopener noreferrer" : "noopener noreferrer"}
              target="_blank"
            >
              {entry.affiliateUrl
                ? messages.common.viewGearAffiliate
                : messages.common.visitWebsite}
            </a>
          </p>
        ) : null}

        <article
          lang="en"
          className="prose-gsp mt-8 max-w-3xl"
          dangerouslySetInnerHTML={{ __html: entry.bodyHtml }}
        />
      </Container>
    </main>
  );
}
