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
