import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { AudienceBadge } from "@/components/AudienceBadge";
import { Container } from "@/components/Container";
import { HowWeReviewed } from "@/components/HowWeReviewed";
import { JsonLd } from "@/components/JsonLd";
import { OriginalLanguageNote } from "@/components/LegalNotice";
import { LocaleLink } from "@/components/LocaleLink";
import { ReviewDisclosure } from "@/components/ReviewDisclosure";
import { ReviewTypeBadge } from "@/components/ReviewTypeBadge";
import { HANDS_ON_REVIEWS_ENABLED } from "@/lib/hands-on-reviews";
import { interpolate } from "@/lib/i18n/messages";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { localePath } from "@/lib/i18n/paths";
import { resolveLocale } from "@/lib/i18n/page";
import { getAllReviews, getReview, getReviews } from "@/lib/reviews";
import { PUBLIC_SITE_URL } from "@/lib/site";

export async function generateStaticParams() {
  const reviews = await getAllReviews();
  return reviews.map((review) => ({ slug: review.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const { locale, messages } = await resolveLocale(Promise.resolve({ lang }));
  const review = await getReview(slug, locale);
  if (!review) return { title: messages.reviews.fallbackTitle };
  if (review.reviewType === "hands-on" && !HANDS_ON_REVIEWS_ENABLED) {
    return { title: messages.reviews.title };
  }
  return localizedMetadata({
    locale,
    path: `/reviews/${review.slug}`,
    title: review.title,
    description: review.description,
    type: "article",
  });
}

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const { locale, messages } = await resolveLocale(Promise.resolve({ lang }));
  const review = await getReview(slug, locale);
  if (!review) notFound();
  if (review.reviewType === "hands-on" && !HANDS_ON_REVIEWS_ENABLED) {
    redirect(localePath(locale, "/reviews"));
  }

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: review.title,
    description: review.description,
    dateModified: review.updated,
    inLanguage: locale,
    author: { "@type": "Organization", name: "The GSP Hub" },
    publisher: { "@type": "Organization", name: "The GSP Hub" },
    mainEntityOfPage: `${PUBLIC_SITE_URL}${localePath(locale, `/reviews/${review.slug}`)}`,
  };
  const itemListLd =
    review.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: review.title,
          itemListElement: review.products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${product.brand} ${product.name}`,
            url: product.officialUrl,
          })),
        }
      : null;
  const handsOnReviewLd =
    review.reviewType === "hands-on" &&
    HANDS_ON_REVIEWS_ENABLED &&
    typeof review.editorRating === "number"
      ? {
          "@context": "https://schema.org",
          "@type": "Review",
          name: review.title,
          reviewBody: review.description,
          author: { "@type": "Organization", name: "The GSP Hub" },
          reviewRating: {
            "@type": "Rating",
            ratingValue: review.editorRating,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : null;

  const related = (await getReviews(locale))
    .filter((item) => item.slug !== review.slug)
    .slice(0, 3);

  return (
    <main>
      <JsonLd data={articleLd} />
      {itemListLd ? <JsonLd data={itemListLd} /> : null}
      {handsOnReviewLd ? <JsonLd data={handsOnReviewLd} /> : null}
      <Container className="py-12">
        <p className="text-sm text-muted">
          <LocaleLink href="/reviews" className="hover:underline">
            {messages.reviews.title}
          </LocaleLink>
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <ReviewTypeBadge reviewType={review.reviewType} />
          <span className="text-xs font-semibold uppercase tracking-wide text-rust">
            {messages.reviews.category[review.category]}
          </span>
          <AudienceBadge audience={review.audience} />
        </div>
        <h1 className="mt-3 max-w-3xl font-display text-4xl text-forest">
          {review.title}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">{review.description}</p>
        <OriginalLanguageNote locale={locale} messages={messages} />
        <p className="mt-2 text-sm text-muted">
          {review.updated
            ? interpolate(messages.common.updated, { date: review.updated })
            : ""}
        </p>

        <div className="mt-6 grid max-w-3xl gap-4">
          <HowWeReviewed reviewType={review.reviewType} />
          <ReviewDisclosure review={review} />
        </div>

        {review.reviewType === "hands-on" &&
        typeof review.editorRating === "number" ? (
          <p className="mt-6 text-sm font-semibold text-forest">
            {interpolate(messages.reviews.editorRating, {
              rating: review.editorRating,
            })}
          </p>
        ) : null}

        {review.products.length > 0 ? (
          <section className="mt-10 max-w-3xl">
            <h2 className="font-display text-2xl text-forest">
              {messages.reviews.productsCompared}
            </h2>
            <div className="mt-4 space-y-4">
              {review.products.map((product) => (
                <article
                  key={`${product.brand}-${product.name}`}
                  className="rounded-xl border border-stone-border bg-white p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                    {product.brand}
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-forest">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {product.gspFitNotes}
                  </p>
                  {product.bestFor ? (
                    <p className="mt-2 text-sm text-ink">
                      <strong>{messages.common.bestFor}:</strong> {product.bestFor}
                    </p>
                  ) : null}
                  {product.pros.length > 0 ? (
                    <div className="mt-3">
                      <p className="text-sm font-semibold text-forest">
                        {messages.reviews.publishedPluses}
                      </p>
                      <ul className="mt-1 list-disc pl-5 text-sm leading-6 text-muted">
                        {product.pros.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {product.cons.length > 0 ? (
                    <div className="mt-3">
                      <p className="text-sm font-semibold text-forest">
                        {messages.reviews.limits}
                      </p>
                      <ul className="mt-1 list-disc pl-5 text-sm leading-6 text-muted">
                        {product.cons.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  <p className="mt-4 text-sm">
                    <a
                      href={product.officialUrl}
                      className="text-forest underline"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {messages.reviews.officialPage}
                    </a>
                    {product.affiliateUrl ? (
                      <>
                        {" · "}
                        <a
                          href={product.affiliateUrl}
                          className="text-forest underline"
                          rel="noopener noreferrer sponsored"
                          target="_blank"
                        >
                          {messages.reviews.affiliateLink}
                        </a>
                      </>
                    ) : null}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <article
          className="prose-gsp mt-8 max-w-3xl"
          dangerouslySetInnerHTML={{ __html: review.bodyHtml }}
        />

        {review.sources.length > 0 ? (
          <section className="mt-10 max-w-3xl">
            <h2 className="font-display text-2xl text-forest">{messages.reviews.sources}</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6">
              {review.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    className="text-forest underline"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {related.length > 0 ? (
          <section className="mt-10 max-w-3xl">
            <h2 className="font-display text-2xl text-forest">{messages.reviews.moreReviews}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {related.map((item) => (
                <li key={item.slug}>
                  <LocaleLink
                    href={`/reviews/${item.slug}`}
                    className="text-forest underline"
                  >
                    {item.title}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>
    </main>
  );
}
