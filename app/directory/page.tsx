import type { Metadata } from "next";
import { AffiliateBanner } from "@/components/AffiliateBanner";
import { Container } from "@/components/Container";
import { DirectoryExplorer } from "@/components/DirectoryExplorer";
import { SponsorSlot } from "@/components/SponsorSlot";
import { getDirectoryEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Directory",
  description:
    "Find GSP breeders, rescues, trainers, clubs, events, gear, health resources, and everyday owner references.",
  openGraph: {
    title: "The GSP Hub Directory",
    description:
      "Find GSP breeders, rescues, trainers, clubs, events, gear, health resources, and everyday owner references.",
  },
};

export default async function DirectoryPage() {
  const entries = await getDirectoryEntries();

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Directory
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          Breeders, trainers, events, gear, and health resources
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          Search the listings, filter by audience or category, and narrow Breeders &
          Rescues by region. Gear entries give general guidance to help you choose what suits you and your dog.
        </p>
        <div className="mt-8">
          <SponsorSlot />
        </div>
        <div className="mt-6">
          <AffiliateBanner />
        </div>
        <div className="mt-8">
          <DirectoryExplorer entries={entries} showRegionFilter />
        </div>
      </Container>
    </main>
  );
}
