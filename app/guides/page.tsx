import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { getGuides } from "@/lib/content";
import { MERCH_ENABLED } from "@/lib/merch";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Practical German Shorthaired Pointer guides for training, exercise, gear, and health.",
  openGraph: {
    title: "The GSP Hub Guides",
    description:
      "Practical German Shorthaired Pointer guides for training, exercise, gear, and health.",
  },
};

export default async function GuidesPage() {
  const guides = await getGuides();

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Guides
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          Practical GSP guides
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          Short, structured pages for training, daily exercise, gear, and health.
          Each guide opens with a quick answer, then checklists and FAQs.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="rounded-xl border border-stone-border bg-white p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                {guide.category}
              </p>
              <h2 className="mt-2 font-display text-2xl text-forest">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                {guide.description}
              </p>
            </Link>
          ))}
        </div>
        {MERCH_ENABLED ? (
          <p className="mt-8 text-sm text-muted">
            Looking for printable planners? See the{" "}
            <Link href="/merch#digital-products" className="text-forest underline">
              digital products
            </Link>
            .
          </p>
        ) : null}
      </Container>
    </main>
  );
}
