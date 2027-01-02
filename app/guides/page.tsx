import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { GuidesExplorer } from "@/components/GuidesExplorer";
import { getGuides } from "@/lib/content";
import { MERCH_ENABLED } from "@/lib/merch";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Practical German Shorthaired Pointer guides for everyday home life, training, exercise, gear, health, and field work.",
  openGraph: {
    title: "The GSP Hub Guides",
    description:
      "Practical German Shorthaired Pointer guides for everyday home life, training, exercise, gear, health, and field work.",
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
          Short, structured pages for life with a GSP at home and in the field.
          Filter by audience, then open a guide for the quick answer, checklists,
          and FAQs.
        </p>
        <div className="mt-8">
          <GuidesExplorer guides={guides} />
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
