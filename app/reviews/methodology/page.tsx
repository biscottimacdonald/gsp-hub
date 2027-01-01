import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { HANDS_ON_REVIEWS_ENABLED } from "@/lib/hands-on-reviews";

export const metadata: Metadata = {
  title: "Review methodology",
  description:
    "How The GSP Hub reviews GSP gear and food, including review types, disclosures, and editorial independence.",
  openGraph: {
    title: "Review methodology · The GSP Hub",
    description:
      "How The GSP Hub reviews GSP gear and food, including review types, disclosures, and editorial independence.",
  },
};

export default function ReviewMethodologyPage() {
  return (
    <main>
      <Container className="py-12">
        <p className="text-sm text-muted">
          <Link href="/reviews" className="hover:underline">
            Reviews
          </Link>
        </p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Methodology
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          How The GSP Hub reviews products
        </h1>
        <div className="prose-gsp mt-6 max-w-3xl">
          <p>
            Reviews on this site are written for German Shorthaired Pointer
            households. A deep chest, a lean waist, and a high need for work
            change what &quot;fits&quot; means. Every published page is labeled
            with its review type.
          </p>
          <h2>Review types</h2>
          {HANDS_ON_REVIEWS_ENABLED ? (
            <>
              <h3>Tested by Scott & Edward</h3>
              <p>
                Hands-on reviews come after Scott and his GSP Edward use a
                product. Those pages cover fit on a deep-chested, lean GSP,
                durability, how the product held up, pros, cons, a rating, and
                photos when available. A hands-on rating appears only on that
                review type.
              </p>
            </>
          ) : (
            <>
              <h3>Hands-on testing</h3>
              <p>
                Hands-on testing by Scott and Edward is coming soon. Until those
                reviews are published, this section does not present products as
                tested by The GSP Hub.
              </p>
            </>
          )}
          <h3>Researched buyer&apos;s guide</h3>
          <p>
            We have not tested these products; this guide compares manufacturer
            specs, sizing guidance, and published sources. Researched guides do
            not carry an editor rating, star score, or invented test result.
          </p>
          <h3>Reader review</h3>
          <p>
            Readers can submit a product experience from the{" "}
            <Link href="/reviews#submit-a-review">reviews page</Link>.
            Submissions are emailed to the editors. They are not published
            automatically. A reader review appears only after editorial review,
            and only if it is the submitter&apos;s honest experience with no
            compensation.
          </p>
          <h2>Sources</h2>
          <p>
            Researched guides cite manufacturer pages and reputable sources such
            as the AKC, AVMA, WSAVA, ACVS, and AVSAB. We do not invent
            reviewers, quotes, user star ratings, testimonials, test results,
            or statistics.
          </p>
          <h2>Editorial independence</h2>
          <p>
            Sponsorship never buys a rating. Affiliate links, free samples, and
            paid placements are disclosed on the page. A commission or a gifted
            product does not change a ranking or a conclusion. If a manufacturer
            wants to send a product for review, use the{" "}
            <Link href="/contact#sponsor">contact form sponsor option</Link>.
            Sending a product does not guarantee coverage or a favorable note.
          </p>
          <h2>Health and training</h2>
          <p>
            Food pages are educational and are not a substitute for veterinary
            advice. Training-collar pages cite published welfare guidance and
            encourage professional help. They are not a training prescription.
          </p>
        </div>
      </Container>
    </main>
  );
}
