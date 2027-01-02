import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { LocaleLink } from "@/components/LocaleLink";
import { HANDS_ON_REVIEWS_ENABLED } from "@/lib/hands-on-reviews";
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
    path: "/reviews/methodology",
    title: messages.methodology.title,
    description: messages.methodology.description,
    openGraphTitle: messages.methodology.ogTitle,
  });
}

export default async function ReviewMethodologyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { messages } = await resolveLocale(params);

  return (
    <main>
      <Container className="py-12">
        <p className="text-sm text-muted">
          <LocaleLink href="/reviews" className="hover:underline">
            {messages.reviews.title}
          </LocaleLink>
        </p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.methodology.eyebrow}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.methodology.heading}
        </h1>
        <div className="prose-gsp mt-6 max-w-3xl">
          <p>{messages.methodology.intro}</p>
          <h2>{messages.methodology.types}</h2>
          {HANDS_ON_REVIEWS_ENABLED ? (
            <>
              <h3>{messages.methodology.handsOnTitle}</h3>
              <p>{messages.methodology.handsOnBody}</p>
            </>
          ) : null}
          <h3>{messages.methodology.researchedTitle}</h3>
          <p>{messages.methodology.researchedBody}</p>
          <h3>{messages.methodology.readerTitle}</h3>
          <p>
            {messages.methodology.readerBodyBefore}{" "}
            <LocaleLink href="/reviews#submit-a-review">
              {messages.methodology.readerLink}
            </LocaleLink>
            . {messages.methodology.readerBodyAfter}
          </p>
          <h2>{messages.methodology.sources}</h2>
          <p>{messages.methodology.sourcesBody}</p>
          <h2>{messages.methodology.independence}</h2>
          <p>
            {messages.methodology.independenceBefore}{" "}
            <LocaleLink href="/contact#sponsor">
              {messages.methodology.sponsorLink}
            </LocaleLink>
            . {messages.methodology.independenceAfter}
          </p>
          <h2>{messages.methodology.health}</h2>
          <p>{messages.methodology.healthBody}</p>
        </div>
      </Container>
    </main>
  );
}
