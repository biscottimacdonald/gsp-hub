import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AffiliateBanner } from "@/components/AffiliateBanner";
import { Container } from "@/components/Container";
import { DirectoryExplorer } from "@/components/DirectoryExplorer";
import { getDirectoryEntriesByCategory } from "@/lib/content";
import {
  DIRECTORY_CATEGORIES,
  getCategoryMeta,
  isDirectoryCategory,
} from "@/lib/site";

export async function generateStaticParams() {
  return DIRECTORY_CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!isDirectoryCategory(category)) {
    return { title: "Directory" };
  }
  const meta = getCategoryMeta(category);
  return {
    title: meta.name,
    description: meta.description,
    openGraph: {
      title: `${meta.name} · The GSP Hub`,
      description: meta.description,
    },
  };
}

export default async function DirectoryCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isDirectoryCategory(category)) notFound();

  const meta = getCategoryMeta(category);
  const entries = await getDirectoryEntriesByCategory(category);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Directory
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">{meta.name}</h1>
        <p className="mt-3 max-w-3xl text-muted">{meta.description}</p>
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
