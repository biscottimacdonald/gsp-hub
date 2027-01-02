import type { Metadata } from "next";
import { AffiliateBanner } from "@/components/AffiliateBanner";
import { Container } from "@/components/Container";
import { DirectoryExplorer } from "@/components/DirectoryExplorer";
import { DirectoryUsNote } from "@/components/LegalNotice";
import { SponsorSlot } from "@/components/SponsorSlot";
import { getDirectoryEntries } from "@/lib/content";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { locale, messages } = await resolveLocale(params);
  return localizedMetadata({
    locale,
    path: "/directory",
    title: messages.directory.title,
    description: messages.directory.description,
    openGraphTitle: messages.directory.ogTitle,
  });
}

export default async function DirectoryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { locale, messages } = await resolveLocale(params);
  const entries = await getDirectoryEntries();

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.directory.title}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.directory.heading}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          {messages.directory.intro}
        </p>
        {locale !== "en" ? <DirectoryUsNote messages={messages} /> : null}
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
