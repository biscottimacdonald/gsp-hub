export type PodProvider = "printful" | "printify" | "shopify" | "unassigned";
export type ProductStatus = "coming-soon" | "available" | "sold-out";
export type MerchCategory = "tee" | "hoodie" | "hat" | "crewneck";
export type ArtworkId =
  | "field-point"
  | "versatile-hoodie"
  | "line-art-cap"
  | "zero-off-switch"
  | "waxed-hat"
  | "liver-roan"
  | "trail-pocket";

export type MerchProduct = {
  slug: string;
  name: string;
  description: string;
  priceLabel: string;
  podProvider: PodProvider;
  podSku: string;
  stripePaymentLinkUrl: string | null;
  status: ProductStatus;
  category: MerchCategory;
  sizes: string[];
  colors: string[];
  designNotes: string;
  featured: boolean;
  artwork: ArtworkId;
};

export type DigitalProduct = {
  slug: string;
  name: string;
  description: string;
  priceLabel: string;
  stripePaymentLinkUrl: string | null;
  status: ProductStatus;
  format: string;
};

export const merchProducts: MerchProduct[] = [
  {
    slug: "field-point-vintage-tee",
    name: "Field Point Vintage Tee",
    description:
      "A washed, everyday tee with a quiet pointing-dog mark. Built for kennel mornings and town errands.",
    priceLabel: "$32",
    podProvider: "unassigned",
    podSku: "GSP-TEE-FIELD-POINT",
    stripePaymentLinkUrl: null,
    status: "coming-soon",
    category: "tee",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Field Cream", "Forest", "Washed Black"],
    designNotes:
      "Vintage chest print, small back-neck mark, no neon inks. Keep the dog silhouette readable at a distance.",
    featured: true,
    artwork: "field-point",
  },
  {
    slug: "versatile-hunting-dog-heavyweight-hoodie",
    name: "Versatile Hunting Dog Heavyweight Hoodie",
    description:
      "A heavyweight hoodie for cold truck rides and late covers. Clean type, no cartoon mascot.",
    priceLabel: "$68",
    podProvider: "unassigned",
    podSku: "GSP-HOOD-VERSATILE",
    stripePaymentLinkUrl: null,
    status: "coming-soon",
    category: "hoodie",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Forest", "Saddle", "Heather Stone"],
    designNotes:
      "Left-chest wordmark, full back type lockup. Use garment-dyed blanks when the POD partner allows it.",
    featured: true,
    artwork: "versatile-hoodie",
  },
  {
    slug: "minimalist-gsp-line-art-cap",
    name: "Minimalist GSP Line-Art Cap",
    description:
      "An unstructured cap with a single-line GSP head study. Easy to wear on the gun range or the coffee run.",
    priceLabel: "$28",
    podProvider: "unassigned",
    podSku: "GSP-HAT-LINE-ART",
    stripePaymentLinkUrl: null,
    status: "coming-soon",
    category: "hat",
    sizes: ["Adjustable"],
    colors: ["Khaki", "Forest", "Black"],
    designNotes:
      "Embroidered line art, low stitch count, no puff ink. Keep the outline thin enough for a dad-cap panel.",
    featured: true,
    artwork: "line-art-cap",
  },
  {
    slug: "zero-off-switch-humorous-tee",
    name: '"Zero Off-Switch" Humorous Tee',
    description:
      "For the household that already knows: the dog does not power down. Dry humor, still wearable in public.",
    priceLabel: "$30",
    podProvider: "unassigned",
    podSku: "GSP-TEE-OFF-SWITCH",
    stripePaymentLinkUrl: null,
    status: "coming-soon",
    category: "tee",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Field Cream", "Rust", "Forest"],
    designNotes:
      "Type-led joke with a small pointing-dog underline. Avoid novelty fonts that will not age well.",
    featured: false,
    artwork: "zero-off-switch",
  },
  {
    slug: "upland-season-waxed-canvas-hat",
    name: "Upland Season Waxed Canvas Hat",
    description:
      "A field-leaning hat concept with a waxed-canvas look and a small season mark. Built as a future POD or cut-and-sew drop.",
    priceLabel: "$36",
    podProvider: "unassigned",
    podSku: "GSP-HAT-UPLAND-WAXED",
    stripePaymentLinkUrl: null,
    status: "coming-soon",
    category: "hat",
    sizes: ["S/M", "L/XL"],
    colors: ["Olive Wax", "Tobacco"],
    designNotes:
      "If waxed canvas is unavailable from the POD partner, substitute a structured twill cap and keep the same mark.",
    featured: false,
    artwork: "waxed-hat",
  },
  {
    slug: "liver-and-roan-heritage-crewneck",
    name: "Liver & Roan Heritage Crewneck",
    description:
      "A midweight crewneck that nods to classic GSP color without turning the shirt into a breed poster.",
    priceLabel: "$58",
    podProvider: "unassigned",
    podSku: "GSP-CREW-LIVER-ROAN",
    stripePaymentLinkUrl: null,
    status: "coming-soon",
    category: "crewneck",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Liver", "Roan Gray", "Cream"],
    designNotes:
      "Two-color heritage lockup. Liver and roan should read as coat colors, not as loud sports graphics.",
    featured: true,
    artwork: "liver-roan",
  },
  {
    slug: "trail-and-field-pocket-tee",
    name: "Trail & Field Pocket Tee",
    description:
      "A pocket tee for people who split time between woods roads and weekend covers. Small mark, useful shirt.",
    priceLabel: "$34",
    podProvider: "unassigned",
    podSku: "GSP-TEE-TRAIL-POCKET",
    stripePaymentLinkUrl: null,
    status: "coming-soon",
    category: "tee",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Olive", "Field Cream", "Charcoal"],
    designNotes:
      "Pocket print only. Keep the rest of the shirt blank so it layers under a vest.",
    featured: false,
    artwork: "trail-pocket",
  },
];

export const digitalProducts: DigitalProduct[] = [
  {
    slug: "gsp-puppy-12-week-training-checklist",
    name: "GSP Puppy 12-Week Training Checklist",
    description:
      "A printable week-by-week checklist covering crate manners, recall foundations, handling, and calm house routines.",
    priceLabel: "$12",
    stripePaymentLinkUrl: null,
    status: "coming-soon",
    format: "PDF checklist",
  },
  {
    slug: "upland-season-field-bag-conditioning-planner",
    name: "Upland Season Field Bag & Conditioning Planner",
    description:
      "A season planner for conditioning miles, recovery days, field-bag packing, and pre-hunt checklists.",
    priceLabel: "$14",
    stripePaymentLinkUrl: null,
    status: "coming-soon",
    format: "PDF planner",
  },
  {
    slug: "new-gsp-owner-first-month-playbook",
    name: "New GSP Owner First-Month Playbook",
    description:
      "A first-month guide for bringing a GSP home: schedule, exercise targets, crate plan, and when to call the vet.",
    priceLabel: "$16",
    stripePaymentLinkUrl: null,
    status: "coming-soon",
    format: "PDF playbook",
  },
];

export function getMerchProduct(slug: string): MerchProduct | undefined {
  return merchProducts.find((product) => product.slug === slug);
}

export function getFeaturedMerch(limit = 3): MerchProduct[] {
  return merchProducts.filter((product) => product.featured).slice(0, limit);
}
