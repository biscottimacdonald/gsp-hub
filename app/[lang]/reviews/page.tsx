import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { LocaleLink } from "@/components/LocaleLink";
import { ReaderReviewForm } from "@/components/ReaderReviewForm";
import { ReviewExplorer } from "@/components/ReviewExplorer";
import { HANDS_ON_REVIEWS_ENABLED } from "@/lib/hands-on-reviews";
import { interpolate } from "@/lib/i18n/messages";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { localePath } from "@/lib/i18n/paths";
import { resolveLocale } from "@/lib/i18n/page";
import { getReviewCounts, getReviews } from "@/lib/reviews";
import { PUBLIC_SITE_URL } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { locale, messages } = await resolveLocale(params);
  return localizedMetadata({
    locale,
    path: "/reviews",
    title: messages.reviews.title,
    description: messages.reviews.description,
    openGraphTitle: messages.reviews.ogTitle,
  });
}

export default async function ReviewsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { locale, messages } = await resolveLocale(params);
  const [reviews, counts] = await Promise.all([
    getReviews(locale),
    getReviewCounts(locale),
  ]);
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: messages.reviews.ogTitle,
    itemListElement: reviews.map((review, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${PUBLIC_SITE_URL}${localePath(locale, `/reviews/${review.slug}`)}`,
      name: review.title,
    })),
  };

  const countBits = [
    counts.harnesses
      ? `${counts.harnesses} ${messages.reviews.countNoun.harnesses}`
      : "",
    counts.collars ? `${counts.collars} ${messages.reviews.countNoun.collars}` : "",
    counts["e-collars-training-collars"]
      ? `${counts["e-collars-training-collars"]} ${messages.reviews.countNoun["e-collars-training-collars"]}`
      : "",
    counts["food-nutrition"]
      ? `${counts["food-nutrition"]} ${messages.reviews.countNoun["food-nutrition"]}`
      : "",
  ].filter(Boolean);

  return (
    <main>
      <JsonLd data={itemListLd} />
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.reviews.title}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.reviews.heading}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          {messages.reviews.intro}
        </p>
        <p className="mt-3 text-sm text-muted">
          {interpolate(messages.reviews.published, {
            count: reviews.length,
            noun:
              reviews.length === 1
                ? messages.reviews.review
                : messages.reviews.reviews,
            plural: reviews.length === 1 ? "" : "s",
          })}
          {countBits.length ? ` · ${countBits.join(" · ")}` : ""}
          .{" "}
          <LocaleLink href="/reviews/methodology" className="text-forest underline">
            {messages.reviews.howWeReview}
          </LocaleLink>
        </p>

        <div className="mt-8">
          <ReviewExplorer
            reviews={reviews.map((review) => ({
              slug: review.slug,
              title: review.title,
              description: review.description,
              category: review.category,
              reviewType: review.reviewType,
              audience: review.audience,
              updated: review.updated,
            }))}
          />
        </div>

        <section className="mt-12 rounded-xl border border-stone-border bg-stone p-5">
          <h2 className="font-display text-2xl text-forest">{messages.reviews.typesTitle}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
            {HANDS_ON_REVIEWS_ENABLED ? (
              <li>
                <strong className="text-forest">{messages.reviews.handsOnOn}</strong>{" "}
                {messages.reviews.handsOnOnBody}
              </li>
            ) : null}
            <li>
              <strong className="text-forest">{messages.reviews.researchedLabel}</strong>{" "}
              {messages.reviews.researchedBody}
            </li>
            <li>
              <strong className="text-forest">{messages.reviews.readerLabel}</strong>{" "}
              {messages.reviews.readerBody}
            </li>
          </ul>
        </section>

        <section
          id="submit-a-review"
          className="mt-12 scroll-mt-24 rounded-xl border border-stone-border bg-white p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
            {messages.reviews.readerEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl text-forest">
            {messages.reviews.shareTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            {messages.reviews.shareBody}{" "}
            <LocaleLink href="/privacy" className="text-forest underline">
              {messages.reviews.privacyNotice}
            </LocaleLink>{" "}
            {messages.reviews.shareBodyEnd}
          </p>
          <div className="mt-6 max-w-xl">
            <ReaderReviewForm />
          </div>
        </section>
      </Container>
    </main>
  );
}
