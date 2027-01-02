import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";
import { parseAudience } from "@/lib/audience";
import { HANDS_ON_REVIEWS_ENABLED } from "@/lib/hands-on-reviews";
import {
  asBoolean,
  asNumber,
  asString,
  asStringArray,
  markdownToHtml,
} from "@/lib/markdown";
import {
  REVIEW_CATEGORIES,
  isReviewCategory,
  isReviewType,
} from "@/lib/review-meta";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import type {
  Review,
  ReviewCategorySlug,
  ReviewProduct,
  ReviewSource,
} from "@/lib/types";

export {
  REVIEW_CATEGORIES,
  REVIEW_TYPE_LABELS,
  getReviewCategoryMeta,
  getVisibleReviewTypes,
  isReviewCategory,
  isReviewType,
} from "@/lib/review-meta";

const CONTENT_ROOT = path.join(process.cwd(), "content", "reviews");

function parseProducts(value: unknown): ReviewProduct[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    const name = asString(record.name);
    const brand = asString(record.brand);
    const officialUrl = asString(record.officialUrl);
    if (!name || !brand || !officialUrl) return [];
    const affiliateRaw = record.affiliateUrl;
    return [
      {
        name,
        brand,
        officialUrl,
        affiliateUrl:
          typeof affiliateRaw === "string" && affiliateRaw.trim()
            ? affiliateRaw.trim()
            : null,
        gspFitNotes: asString(record.gspFitNotes),
        pros: asStringArray(record.pros),
        cons: asStringArray(record.cons),
        bestFor: asString(record.bestFor),
      },
    ];
  });
}

function parseSources(value: unknown): ReviewSource[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    const title = asString(record.title);
    const url = asString(record.url);
    if (!title || !url) return [];
    return [{ title, url }];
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

function isPublicReview(review: Review): boolean {
  if (review.reviewType === "hands-on" && !HANDS_ON_REVIEWS_ENABLED) {
    return false;
  }
  return true;
}

async function parseReviewFile(
  filePath: string,
  file: string,
): Promise<Review | null> {
  const raw = await fs.readFile(filePath, "utf8");
  const parsed = matter(raw);
  const data = parsed.data as Record<string, unknown>;
  const slug = asString(data.slug, file.replace(/\.md$/, ""));
  const categoryValue = asString(data.category);
  const reviewTypeValue = asString(data.reviewType);
  if (!isReviewCategory(categoryValue) || !isReviewType(reviewTypeValue)) {
    return null;
  }

  const editorRating =
    reviewTypeValue === "hands-on" ? asNumber(data.editorRating) : undefined;

  return {
    slug,
    title: asString(data.title, slug),
    description: asString(data.description),
    category: categoryValue,
    reviewType: reviewTypeValue,
    audience: parseAudience(data.audience),
    products: parseProducts(data.products),
    editorRating,
    affiliateLinks: asBoolean(data.affiliateLinks),
    freeSample: asBoolean(data.freeSample),
    sponsored: asBoolean(data.sponsored),
    sponsorName: asString(data.sponsorName) || undefined,
    updated: asString(data.updated),
    sources: parseSources(data.sources),
    featured: asBoolean(data.featured),
    bodyMarkdown: parsed.content.trim(),
    bodyHtml: await markdownToHtml(parsed.content),
  };
}

export async function getAllReviews(
  locale: Locale = DEFAULT_LOCALE,
): Promise<Review[]> {
  "use cache";
  cacheLife("max");

  const englishFiles = await readMarkdownFiles(CONTENT_ROOT);
  const localizedDirectory =
    locale === DEFAULT_LOCALE ? CONTENT_ROOT : path.join(CONTENT_ROOT, locale);
  const localizedFiles =
    locale === DEFAULT_LOCALE
      ? englishFiles
      : await readMarkdownFiles(localizedDirectory);
  const localized = new Set(localizedFiles);
  const reviews: Review[] = [];

  for (const file of englishFiles) {
    const useLocalized = locale !== DEFAULT_LOCALE && localized.has(file);
    const directory = useLocalized ? localizedDirectory : CONTENT_ROOT;
    const review = await parseReviewFile(path.join(directory, file), file);
    if (review) reviews.push(review);
  }

  return reviews.sort((a, b) => b.updated.localeCompare(a.updated));
}

export async function getReviews(
  locale: Locale = DEFAULT_LOCALE,
): Promise<Review[]> {
  const reviews = await getAllReviews(locale);
  return reviews.filter(isPublicReview);
}

export async function getReview(
  slug: string,
  locale: Locale = DEFAULT_LOCALE,
): Promise<Review | undefined> {
  const reviews = await getAllReviews(locale);
  return reviews.find((review) => review.slug === slug);
}

export async function hasReviewTranslation(
  slug: string,
  locale: Locale,
): Promise<boolean> {
  if (locale === DEFAULT_LOCALE) return true;
  try {
    await fs.access(path.join(CONTENT_ROOT, locale, `${slug}.md`));
    return true;
  } catch {
    return false;
  }
}

export async function getReviewCounts(
  locale: Locale = DEFAULT_LOCALE,
): Promise<Record<ReviewCategorySlug, number>> {
  const reviews = await getReviews(locale);
  return REVIEW_CATEGORIES.reduce(
    (counts, category) => {
      counts[category.slug] = reviews.filter(
        (review) => review.category === category.slug,
      ).length;
      return counts;
    },
    {} as Record<ReviewCategorySlug, number>,
  );
}
