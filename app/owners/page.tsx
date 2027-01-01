import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { DirectoryCard } from "@/components/DirectoryCard";
import { getDirectoryEntriesByAudience, getGuidesByAudience } from "@/lib/content";

export const metadata: Metadata = {
  title: "Living with a GSP",
  description:
    "Everyday German Shorthaired Pointer owner guides and resources for puppies, home life, health, training basics, travel, and finding help nearby.",
  openGraph: {
    title: "Living with a GSP · The GSP Hub",
    description:
      "Everyday German Shorthaired Pointer owner guides and resources for puppies, home life, health, training basics, travel, and finding help nearby.",
  },
};

export default async function OwnersPage() {
  const [guides, entries] = await Promise.all([
    getGuidesByAudience("owners"),
    getDirectoryEntriesByAudience("owners"),
  ]);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Everyday owners
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          I live with a GSP
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          For people who share a home with a German Shorthaired Pointer and want
          practical help with puppies, exercise, manners, health, yards, travel,
          and finding a veterinarian or trainer. Field work is welcome here too;
          it is not required.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/guides"
            className="inline-flex justify-center rounded-md bg-rust px-5 py-3 text-sm font-semibold text-white"
          >
            Browse all guides
          </Link>
          <Link
            href="/directory"
            className="inline-flex justify-center rounded-md border border-stone-border px-5 py-3 text-sm font-semibold text-forest"
          >
            Browse the directory
          </Link>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-3xl text-forest">Owner guides</h2>
          <p className="mt-2 text-muted">
            Pages tagged for everyday owners, plus guides that serve both home
            life and field work.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="rounded-xl border border-stone-border bg-white p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                  {guide.category}
                </p>
                <h3 className="mt-2 font-display text-2xl text-forest">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {guide.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl text-forest">Owner resources</h2>
          <p className="mt-2 text-muted">
            National references for health, training, poison control, veterinary
            care, travel, breeders, and rescue.
          </p>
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
