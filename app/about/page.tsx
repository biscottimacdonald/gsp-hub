import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why The GSP Hub exists, how listings are edited, and how affiliate links and sponsorships are handled.",
  openGraph: {
    title: "About The GSP Hub",
    description:
      "Why The GSP Hub exists, how listings are edited, and how affiliate links and sponsorships are handled.",
  },
};

export default function AboutPage() {
  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          About
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          A practical hub for GSP people
        </h1>
        <div className="prose-gsp mt-6 max-w-3xl">
          <h2>Mission</h2>
          <p>
            The GSP Hub exists to help German Shorthaired Pointer owners find clear
            training guidance, honest health reminders, and a directory they can
            actually use. The breed asks a lot of a household. The internet often
            answers with noise.
          </p>
          <h2>Why this site exists</h2>
          <p>
            GSPs are versatile hunting dogs with a high need for work, scent, and
            structure. People who simply live with a GSP need a home-life map:
            puppies, manners, yards, travel, and health. People who hunt, trial,
            breed, or rescue need a cleaner way to find clubs, events, and gear.
            This site is built as both maps: guides, listings, and a short
            newsletter.
          </p>
          <h2>Editorial standards</h2>
          <ul>
            <li>National organizations are described from public, general facts.</li>
            <li>
              Our directory points to public information from breed clubs, rescues, and other organizations. General gear entries describe what to look for rather than endorsing a specific product.
            </li>
            <li>
              Health pages are educational. They are not a substitute for a
              veterinarian.
            </li>
            <li>
              Training pages favor reward-based, field-aware methods and daily
              structure.
            </li>
          </ul>
          <h2>Affiliate and sponsorship transparency</h2>
          <p>
            Some gear listings may use affiliate links. Those links are labeled.
            A commission never buys a ranking. Sponsored sections are clearly marked and kept separate from directory order. If you want to sponsor the site or a newsletter issue, use the{" "}
            <Link href="/contact#sponsor">contact form</Link>.
          </p>
          <p>
            The GSP Hub is independent. It is not affiliated with the AKC, GSPCA,
            NAVHDA, or any rescue.
          </p>
        </div>
      </Container>
    </main>
  );
}
