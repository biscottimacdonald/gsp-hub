export const SITE_NAME = "The GSP Hub";
export const SITE_TAGLINE =
  "Home life, training, health, breeders, events, and gear for German Shorthaired Pointer people.";
export const SITE_DESCRIPTION =
  "A practical hub for German Shorthaired Pointer households and the working breed community: everyday owner guides, training and health basics, a directory of breeders, rescues, trainers, and events.";

/** Legal publisher for CAN-SPAM footers. Change this if the mailing address changes. */
export const PUBLISHER_LEGAL_NAME = "Harbor Intelligence Group, LLC";
export const POSTAL_ADDRESS =
  "7901 4th St. N #27645, St. Petersburg, FL 33702";
export const PUBLIC_SITE_URL = "https://thegsphub.com";
export const DEFAULT_REPLY_TO_EMAIL = "hello@thegsphub.com";

export function getPublisherFooterLine(): string {
  return `The GSP Hub is published by ${PUBLISHER_LEGAL_NAME}, ${POSTAL_ADDRESS}.`;
}

export function getReplyToEmail(): string {
  const fromEnv = process.env.RESEND_REPLY_TO?.trim();
  return fromEnv || DEFAULT_REPLY_TO_EMAIL;
}

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const NAV_LINKS = [
  { href: "/directory", label: "Directory" },
  { href: "/guides", label: "Guides" },
  { href: "/reviews", label: "Reviews" },
  { href: "/community", label: "Community" },
  { href: "/merch", label: "Merch" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const DIRECTORY_CATEGORIES = [
  {
    slug: "breeders-rescues",
    name: "Breeders & Rescues",
    shortName: "Breeders",
    description:
      "Responsible breeders, rescue groups, and national clubs that help people find a GSP the right way.",
  },
  {
    slug: "trainers-clubs",
    name: "Trainers & Clubs",
    shortName: "Trainers",
    description:
      "Manners trainers, hunt clubs, and organizations that help GSPs live well at home and in the field.",
  },
  {
    slug: "events",
    name: "Events",
    shortName: "Events",
    description:
      "Field trials, hunt tests, NAVHDA tests, clinics, and community gatherings.",
  },
  {
    slug: "gear-supplies",
    name: "Gear & Supplies",
    shortName: "Gear",
    description:
      "Everyday, trail, and upland kit. Some links may be affiliate links; we say so clearly.",
  },
  {
    slug: "health-training",
    name: "Health & Training Resources",
    shortName: "Health",
    description:
      "Screening, first aid, poison control, veterinary finders, and training references worth bookmarking.",
  },
] as const;

export type DirectoryCategorySlug =
  (typeof DIRECTORY_CATEGORIES)[number]["slug"];

export const DIRECTORY_REGIONS = [
  "Southeast",
  "Midwest",
  "Northeast",
  "West",
  "Southwest",
  "National",
] as const;

export type DirectoryRegion = (typeof DIRECTORY_REGIONS)[number];

export function isDirectoryCategory(
  value: string,
): value is DirectoryCategorySlug {
  return DIRECTORY_CATEGORIES.some((category) => category.slug === value);
}

export function getCategoryMeta(slug: DirectoryCategorySlug) {
  const match = DIRECTORY_CATEGORIES.find((category) => category.slug === slug);
  if (!match) {
    throw new Error(`Unknown directory category: ${slug}`);
  }
  return match;
}
