import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";
import {
  asBoolean,
  asString,
  asStringArray,
  markdownToHtml,
} from "@/lib/markdown";
import { parseAudience, type Audience } from "@/lib/audience";
import {
  DIRECTORY_CATEGORIES,
  DIRECTORY_REGIONS,
  isDirectoryCategory,
  type DirectoryCategorySlug,
  type DirectoryRegion,
} from "@/lib/site";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import type { DirectoryEntry, FaqItem, Guide } from "@/lib/types";

const CONTENT_ROOT = path.join(process.cwd(), "content");

function isRegion(value: string): value is DirectoryRegion {
  return (DIRECTORY_REGIONS as readonly string[]).includes(value);
}

function parseFaq(value: unknown): FaqItem[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    const question = asString(record.question);
    const answer = asString(record.answer);
    if (!question || !answer) return [];
    return [{ question, answer }];
  });
}

async function readMarkdownFiles(directory: string): Promise<string[]> {
  try {
    const files = await fs.readdir(directory);
    return files.filter(
      (file) => file.endsWith(".md") && !file.startsWith("_"),
    );
  } catch {
    return [];
  }
}

export async function getDirectoryEntries(): Promise<DirectoryEntry[]> {
  "use cache";
  cacheLife("max");

  const entries: DirectoryEntry[] = [];

  for (const category of DIRECTORY_CATEGORIES) {
    const directory = path.join(CONTENT_ROOT, "directory", category.slug);
    const files = await readMarkdownFiles(directory);

    for (const file of files) {
      const raw = await fs.readFile(path.join(directory, file), "utf8");
      const parsed = matter(raw);
      const data = parsed.data as Record<string, unknown>;
      const slug = asString(data.slug, file.replace(/\.md$/, ""));
      const categoryValue = asString(data.category, category.slug);
      if (!isDirectoryCategory(categoryValue)) continue;

      const regionValue = asString(data.region);
      entries.push({
        slug,
        title: asString(data.title, slug),
        category: categoryValue,
        summary: asString(data.summary),
        region: isRegion(regionValue) ? regionValue : undefined,
        location: asString(data.location) || undefined,
        website: asString(data.website) || undefined,
        tags: asStringArray(data.tags),
        audience: parseAudience(data.audience),
        isPlaceholder: asBoolean(data.isPlaceholder),
        featured: asBoolean(data.featured),
        affiliateUrl: asString(data.affiliateUrl) || undefined,
        priceRange: asString(data.priceRange) || undefined,
        bestFor: asString(data.bestFor) || undefined,
        bodyMarkdown: parsed.content.trim(),
        bodyHtml: await markdownToHtml(parsed.content),
      });
    }
  }

  return entries.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getDirectoryEntriesByCategory(
  category: DirectoryCategorySlug,
): Promise<DirectoryEntry[]> {
  const entries = await getDirectoryEntries();
  return entries.filter((entry) => entry.category === category);
}

export async function getDirectoryEntry(
  category: DirectoryCategorySlug,
  slug: string,
): Promise<DirectoryEntry | undefined> {
  const entries = await getDirectoryEntriesByCategory(category);
  return entries.find((entry) => entry.slug === slug);
}

export async function getDirectoryCounts(): Promise<
  Record<DirectoryCategorySlug, number>
> {
  const entries = await getDirectoryEntries();
  return DIRECTORY_CATEGORIES.reduce(
    (counts, category) => {
      counts[category.slug] = entries.filter(
        (entry) => entry.category === category.slug,
      ).length;
      return counts;
    },
    {} as Record<DirectoryCategorySlug, number>,
  );
}

async function parseGuideFile(filePath: string, file: string): Promise<Guide> {
  const raw = await fs.readFile(filePath, "utf8");
  const parsed = matter(raw);
  const data = parsed.data as Record<string, unknown>;
  const slug = asString(data.slug, file.replace(/\.md$/, ""));

  return {
    slug,
    title: asString(data.title, slug),
    description: asString(data.description),
    date: asString(data.date),
    updated: asString(data.updated) || undefined,
    category: asString(data.category, "Guide"),
    audience: parseAudience(data.audience),
    quickAnswer: asString(data.quickAnswer),
    faq: parseFaq(data.faq),
    featured: asBoolean(data.featured),
    bodyMarkdown: parsed.content.trim(),
    bodyHtml: await markdownToHtml(parsed.content),
  };
}

export async function getGuides(locale: Locale = DEFAULT_LOCALE): Promise<Guide[]> {
  "use cache";
  cacheLife("max");

  const englishDirectory = path.join(CONTENT_ROOT, "guides");
  const englishFiles = await readMarkdownFiles(englishDirectory);
  const localizedDirectory =
    locale === DEFAULT_LOCALE
      ? englishDirectory
      : path.join(CONTENT_ROOT, "guides", locale);
  const localizedFiles =
    locale === DEFAULT_LOCALE
      ? englishFiles
      : await readMarkdownFiles(localizedDirectory);
  const localized = new Set(localizedFiles);
  const guides: Guide[] = [];

  for (const file of englishFiles) {
    const useLocalized = locale !== DEFAULT_LOCALE && localized.has(file);
    const directory = useLocalized ? localizedDirectory : englishDirectory;
    guides.push(await parseGuideFile(path.join(directory, file), file));
  }

  return guides.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getGuide(
  slug: string,
  locale: Locale = DEFAULT_LOCALE,
): Promise<Guide | undefined> {
  const guides = await getGuides(locale);
  return guides.find((guide) => guide.slug === slug);
}

export async function hasGuideTranslation(
  slug: string,
  locale: Locale,
): Promise<boolean> {
  if (locale === DEFAULT_LOCALE) return true;
  try {
    await fs.access(path.join(CONTENT_ROOT, "guides", locale, `${slug}.md`));
    return true;
  } catch {
    return false;
  }
}

export async function getGuidesByAudience(
  audience: Audience,
  locale: Locale = DEFAULT_LOCALE,
): Promise<Guide[]> {
  const guides = await getGuides(locale);
  return guides.filter(
    (guide) => guide.audience === audience || guide.audience === "both",
  );
}

export async function getDirectoryEntriesByAudience(
  audience: Audience,
): Promise<DirectoryEntry[]> {
  const entries = await getDirectoryEntries();
  return entries.filter(
    (entry) => entry.audience === audience || entry.audience === "both",
  );
}

export async function getHomepageGuides(
  limit = 4,
  locale: Locale = DEFAULT_LOCALE,
): Promise<Guide[]> {
  const guides = await getGuides(locale);
  const ownerGuides = guides.filter((guide) => guide.audience === "owners");
  const sharedOrField = guides.filter((guide) => guide.audience !== "owners");
  const mixed: Guide[] = [];
  const half = Math.ceil(limit / 2);

  for (let index = 0; index < half; index += 1) {
    if (ownerGuides[index]) mixed.push(ownerGuides[index]);
    if (sharedOrField[index] && mixed.length < limit) {
      mixed.push(sharedOrField[index]);
    }
  }

  if (mixed.length < limit) {
    for (const guide of guides) {
      if (mixed.length >= limit) break;
      if (!mixed.some((item) => item.slug === guide.slug)) mixed.push(guide);
    }
  }

  return mixed.slice(0, limit);
}
