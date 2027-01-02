import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AffiliateBanner } from "@/components/AffiliateBanner";
import { Container } from "@/components/Container";
import { DirectoryExplorer } from "@/components/DirectoryExplorer";
import { DirectoryUsNote } from "@/components/LegalNotice";
import { getDirectoryEntriesByCategory } from "@/lib/content";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";
import {
  DIRECTORY_CATEGORIES,
  isDirectoryCategory,
} from "@/lib/site";

export async function generateStaticParams() {
  return DIRECTORY_CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}): Promise<Metadata> {
  const { lang, category } = await params;
  const { locale, messages } = await resolveLocale(Promise.resolve({ lang }));
  if (!isDirectoryCategory(category)) {
    return { title: messages.directory.title };
  }
  const meta = messages.directory.category[category];
  return localizedMetadata({
    locale,
    path: `/directory/${category}`,
    title: meta.name,
    description: meta.description,
  });
}

export default async function DirectoryCategoryPage({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}) {
  const { lang, category } = await params;
  const { locale, messages } = await resolveLocale(Promise.resolve({ lang }));
  if (!isDirectoryCategory(category)) notFound();

  const meta = messages.directory.category[category];
  const entries = await getDirectoryEntriesByCategory(category);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.directory.title}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">{meta.name}</h1>
        <p className="mt-3 max-w-3xl text-muted">{meta.description}</p>
        {locale !== "en" ? <DirectoryUsNote messages={messages} /> : null}
        {category === "gear-supplies" ? (
          <div className="mt-6">
            <AffiliateBanner />
          </div>
        ) : null}
        <div className="mt-8">
          <DirectoryExplorer
            entries={entries}
            initialCategory={category}
            showRegionFilter={category === "breeders-rescues"}
          />
        </div>
      </Container>
    </main>
  );
}
