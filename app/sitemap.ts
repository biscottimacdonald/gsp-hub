import type { MetadataRoute } from "next";
import { merchProducts } from "@/content/merch/products";
import { getDirectoryEntries, getGuides } from "@/lib/content";
import { LOCALES } from "@/lib/i18n/config";
import { languageAlternates, absoluteLocaleUrl } from "@/lib/i18n/metadata";
import { MERCH_ENABLED } from "@/lib/merch";
import { getReviews } from "@/lib/reviews";
import { DIRECTORY_CATEGORIES } from "@/lib/site";

function localizedEntries(
  path: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number,
): MetadataRoute.Sitemap {
  const languages = languageAlternates(path);
  return LOCALES.map((locale) => ({
    url: absoluteLocaleUrl(locale, path),
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [entries, guides, reviews] = await Promise.all([
    getDirectoryEntries(),
    getGuides(),
    getReviews(),
  ]);

  const staticPaths = [
    "",
    "/directory",
    "/guides",
    "/owners",
    "/field",
    "/reviews",
    "/reviews/methodology",
    "/community",
    ...(MERCH_ENABLED ? ["/merch"] : []),
    "/newsletter",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return [
    ...staticPaths.flatMap((path) =>
      localizedEntries(path, "weekly", path === "" ? 1 : 0.8),
    ),
    ...DIRECTORY_CATEGORIES.flatMap((category) =>
      localizedEntries(`/directory/${category.slug}`, "weekly", 0.7),
    ),
    ...entries.flatMap((entry) =>
      localizedEntries(
        `/directory/${entry.category}/${entry.slug}`,
        "monthly",
        0.6,
      ),
    ),
    ...guides.flatMap((guide) =>
      localizedEntries(`/guides/${guide.slug}`, "monthly", 0.7),
    ),
    ...reviews.flatMap((review) =>
      localizedEntries(`/reviews/${review.slug}`, "monthly", 0.7),
    ),
    ...(MERCH_ENABLED
      ? merchProducts.flatMap((product) =>
          localizedEntries(`/merch/${product.slug}`, "monthly", 0.5),
        )
      : []),
  ];
}
