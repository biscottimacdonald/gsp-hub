import credits from "@/public/images/hero/CREDITS.json";

export type HeroSlide = {
  src: string;
  alt: string;
  photographer: string;
  source: string;
  sourceUrl: string;
};

export const HERO_SLIDES: HeroSlide[] = credits.map((credit) => ({
  src: `/images/hero/${credit.filename}`,
  alt: credit.alt,
  photographer: credit.photographer,
  source: credit.source,
  sourceUrl: credit.sourceUrl,
}));
