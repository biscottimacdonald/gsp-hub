import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { DirectoryCard } from "@/components/DirectoryCard";
import { getDirectoryEntriesByAudience, getGuidesByAudience } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hunt, trial, breed, or rescue",
  description:
    "German Shorthaired Pointer field, club, breeder, and rescue guides and directory listings for hunters, trialers, breeders, and rescue volunteers.",
  openGraph: {
    title: "Hunt, trial, breed, or rescue · The GSP Hub",
    description:
      "German Shorthaired Pointer field, club, breeder, and rescue guides and directory listings for hunters, trialers, breeders, and rescue volunteers.",
  },
};

export default async function FieldPage() {
  const [guides, entries] = await Promise.all([
    getGuidesByAudience("field"),
    getDirectoryEntriesByAudience("field"),
  ]);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Working and breed community
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          I hunt, trial, breed or rescue
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          For people who hunt, run NAVHDA or AKC events, belong to a club, breed
          GSPs, or help with rescue. Everyday owner pages stay available when a
          field dog also lives in the house.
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
          <h2 className="font-display text-3xl text-forest">Field guides</h2>
          <p className="mt-2 text-muted">
            Pages tagged for the working community, plus guides that serve both
            field work and home life.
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
          <h2 className="font-display text-3xl text-forest">Field resources</h2>
          <p className="mt-2 text-muted">
            Clubs, tests, trials, breeders, rescues, and gear that support field
            work, plus listings that serve both audiences.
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
