import type { MetadataRoute } from "next";
import { merchProducts } from "@/content/merch/products";
import { getDirectoryEntries, getGuides } from "@/lib/content";
import { MERCH_ENABLED } from "@/lib/merch";
import { getReviews } from "@/lib/reviews";
import { DIRECTORY_CATEGORIES, getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [entries, guides, reviews] = await Promise.all([
    getDirectoryEntries(),
    getGuides(),
    getReviews(),
  ]);

  const staticRoutes = [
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
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const categoryRoutes = DIRECTORY_CATEGORIES.map((category) => ({
    url: `${siteUrl}/directory/${category.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const listingRoutes = entries.map((entry) => ({
    url: `${siteUrl}/directory/${entry.category}/${entry.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const guideRoutes = guides.map((guide) => ({
    url: `${siteUrl}/guides/${guide.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const merchRoutes = MERCH_ENABLED
    ? merchProducts.map((product) => ({
        url: `${siteUrl}/merch/${product.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      }))
    : [];

  const reviewRoutes = reviews.map((review) => ({
    url: `${siteUrl}/reviews/${review.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...listingRoutes,
    ...guideRoutes,
    ...reviewRoutes,
    ...merchRoutes,
  ];
}
