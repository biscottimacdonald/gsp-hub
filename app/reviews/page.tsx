import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { ReaderReviewForm } from "@/components/ReaderReviewForm";
import { ReviewExplorer } from "@/components/ReviewExplorer";
import { HANDS_ON_REVIEWS_ENABLED } from "@/lib/hands-on-reviews";
import { getReviewCounts, getReviews } from "@/lib/reviews";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "GSP-specific gear and food reviews: researched buyer's guides, reader submissions, and a clear disclosure of how each page was prepared.",
  openGraph: {
    title: "The GSP Hub Reviews",
    description:
      "GSP-specific gear and food reviews: researched buyer's guides, reader submissions, and a clear disclosure of how each page was prepared.",
  },
};

export default async function ReviewsPage() {
  const [reviews, counts] = await Promise.all([getReviews(), getReviewCounts()]);
  const siteUrl = getSiteUrl();
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "The GSP Hub Reviews",
    itemListElement: reviews.map((review, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/reviews/${review.slug}`,
      name: review.title,
    })),
  };

  return (
    <main>
      <JsonLd data={itemListLd} />
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Reviews
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          GSP gear and food reviews
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          Buyer&apos;s guides and reader notes for harnesses, collars, training
          tools, food, and other kit that has to fit a German Shorthaired
          Pointer. Every page says how it was prepared.
        </p>
        <p className="mt-3 text-sm text-muted">
          {reviews.length} published {reviews.length === 1 ? "review" : "reviews"}
          {counts.harnesses ? ` · ${counts.harnesses} harness` : ""}
          {counts.collars ? ` · ${counts.collars} collar` : ""}
          {counts["e-collars-training-collars"]
            ? ` · ${counts["e-collars-training-collars"]} e-collar`
            : ""}
          {counts["food-nutrition"] ? ` · ${counts["food-nutrition"]} food` : ""}
          .{" "}
          <Link href="/reviews/methodology" className="text-forest underline">
            How we review
          </Link>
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
          <h2 className="font-display text-2xl text-forest">Review types</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
            {HANDS_ON_REVIEWS_ENABLED ? (
              <li>
                <strong className="text-forest">Tested by Scott & Edward:</strong>{" "}
                hands-on notes after real use, including fit on a deep-chested,
                lean GSP.
              </li>
            ) : (
              <li>
                <strong className="text-forest">Hands-on testing:</strong> coming
                soon. Scott and Edward will publish fit and durability notes
                after they use a product.
              </li>
            )}
            <li>
              <strong className="text-forest">Researched buyer&apos;s guide:</strong>{" "}
              we have not tested these products; the guide compares manufacturer
              specs, sizing guidance, and published sources.
            </li>
            <li>
              <strong className="text-forest">Reader review:</strong> an owner
              submission that is emailed for editorial review and is not
              auto-published.
            </li>
          </ul>
        </section>

        <section
          id="submit-a-review"
          className="mt-12 scroll-mt-24 rounded-xl border border-stone-border bg-white p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
            Reader reviews
          </p>
          <h2 className="mt-2 font-display text-3xl text-forest">
            Share your experience
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Tell us about a product you actually used with your GSP. Submissions
            go to the editors by email. They are not published automatically.
            Read the{" "}
            <Link href="/privacy" className="text-forest underline">
              privacy notice
            </Link>{" "}
            for what we collect.
          </p>
          <div className="mt-6 max-w-xl">
            <ReaderReviewForm />
          </div>
        </section>
      </Container>
    </main>
  );
}
