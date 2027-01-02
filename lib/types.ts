import type { Audience } from "@/lib/audience";
import type { DirectoryCategorySlug, DirectoryRegion } from "@/lib/site";

export type FaqItem = {
  question: string;
  answer: string;
};

export type DirectoryEntry = {
  slug: string;
  title: string;
  category: DirectoryCategorySlug;
  summary: string;
  region?: DirectoryRegion;
  location?: string;
  website?: string;
  tags: string[];
  audience: Audience;
  isPlaceholder: boolean;
  featured: boolean;
  affiliateUrl?: string;
  priceRange?: string;
  bestFor?: string;
  bodyHtml: string;
  bodyMarkdown: string;
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  audience: Audience;
  quickAnswer: string;
  faq: FaqItem[];
  featured: boolean;
  bodyHtml: string;
  bodyMarkdown: string;
};

export type ReviewCategorySlug =
  | "harnesses"
  | "collars"
  | "e-collars-training-collars"
  | "gps-trackers"
  | "food-nutrition"
  | "beds-crates"
  | "toys-enrichment"
  | "travel-car"
  | "field-hunting-gear"
  | "health-grooming";

export type ReviewType = "hands-on" | "researched" | "reader";

export type ReviewProduct = {
  name: string;
  brand: string;
  officialUrl: string;
  affiliateUrl: string | null;
  gspFitNotes: string;
  pros: string[];
  cons: string[];
  bestFor: string;
};

export type ReviewSource = {
  title: string;
  url: string;
};

export type Review = {
  slug: string;
  title: string;
  description: string;
  category: ReviewCategorySlug;
  reviewType: ReviewType;
  audience: Audience;
  products: ReviewProduct[];
  editorRating?: number;
  affiliateLinks: boolean;
  freeSample: boolean;
  sponsored: boolean;
  sponsorName?: string;
  updated: string;
  sources: ReviewSource[];
  featured: boolean;
  bodyHtml: string;
  bodyMarkdown: string;
};

export type InquiryType =
  | "sponsor"
  | "directory"
  | "merch"
  | "general";

export type NewsletterResult = {
  ok: boolean;
  mode: "live" | "preview";
  message: string;
};

export type ContactResult = {
  ok: boolean;
  mode: "live" | "preview";
  message: string;
};
