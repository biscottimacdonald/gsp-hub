import { HANDS_ON_REVIEWS_ENABLED } from "@/lib/hands-on-reviews";
import type {
  ReviewAudience,
  ReviewCategorySlug,
  ReviewType,
} from "@/lib/types";

export const REVIEW_CATEGORIES = [
  {
    slug: "harnesses",
    name: "Harnesses",
    description: "Everyday and no-pull harnesses sized for a deep chest and narrow waist.",
  },
  {
    slug: "collars",
    name: "Collars",
    description: "Flat collars, martingales, and ID for daily wear and recovery.",
  },
  {
    slug: "e-collars-training-collars",
    name: "E-collars & training collars",
    description: "Remote trainers and related collars, with welfare and professional-guidance notes.",
  },
  {
    slug: "gps-trackers",
    name: "GPS trackers",
    description: "Location tools for wide-ranging GSPs.",
  },
  {
    slug: "food-nutrition",
    name: "Food & nutrition",
    description: "How to choose food for an active sporting breed.",
  },
  {
    slug: "beds-crates",
    name: "Beds & crates",
    description: "Rest, crate, and recovery gear.",
  },
  {
    slug: "toys-enrichment",
    name: "Toys & enrichment",
    description: "Chews, puzzles, and work that fits a high-drive dog.",
  },
  {
    slug: "travel-car",
    name: "Travel & car",
    description: "Crates, barriers, and travel kit.",
  },
  {
    slug: "field-hunting-gear",
    name: "Field & hunting gear",
    description: "Upland, water, and hunt-day equipment.",
  },
  {
    slug: "health-grooming",
    name: "Health & grooming",
    description: "Care tools and health-adjacent products.",
  },
] as const;

export const REVIEW_TYPE_LABELS: Record<ReviewType, string> = {
  "hands-on": "Tested by Scott & Edward",
  researched: "Researched buyer's guide",
  reader: "Reader review",
};

export const REVIEW_AUDIENCE_LABELS: Record<ReviewAudience, string> = {
  owners: "Owners",
  field: "Field",
  both: "Owners & field",
};

export function isReviewCategory(value: string): value is ReviewCategorySlug {
  return REVIEW_CATEGORIES.some((category) => category.slug === value);
}

export function isReviewType(value: string): value is ReviewType {
  return value === "hands-on" || value === "researched" || value === "reader";
}

export function isReviewAudience(value: string): value is ReviewAudience {
  return value === "owners" || value === "field" || value === "both";
}

export function getReviewCategoryMeta(slug: ReviewCategorySlug) {
  const match = REVIEW_CATEGORIES.find((category) => category.slug === slug);
  if (!match) {
    throw new Error(`Unknown review category: ${slug}`);
  }
  return match;
}

export function getVisibleReviewTypes(): ReviewType[] {
  if (HANDS_ON_REVIEWS_ENABLED) {
    return ["hands-on", "researched", "reader"];
  }
  return ["researched", "reader"];
}
