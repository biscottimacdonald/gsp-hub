export const AUDIENCES = ["owners", "field", "both"] as const;

export type Audience = (typeof AUDIENCES)[number];

export type AudienceFilter = Audience | "all";

export const AUDIENCE_FILTERS: {
  value: AudienceFilter;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "owners", label: "Everyday owners" },
  { value: "field", label: "Hunt, trial, breed, rescue" },
  { value: "both", label: "Both" },
];

export const AUDIENCE_LABELS: Record<Audience, string> = {
  owners: "Everyday owners",
  field: "Hunt, trial, breed, rescue",
  both: "Owners and field",
};

export function isAudience(value: string): value is Audience {
  return (AUDIENCES as readonly string[]).includes(value);
}

export function parseAudience(value: unknown, fallback: Audience = "both"): Audience {
  return typeof value === "string" && isAudience(value) ? value : fallback;
}

export function matchesAudience(
  itemAudience: Audience,
  filter: AudienceFilter,
): boolean {
  if (filter === "all") return true;
  if (filter === "both") return itemAudience === "both";
  return itemAudience === filter || itemAudience === "both";
}

export function parseAudienceFilter(value: unknown): AudienceFilter {
  if (value === "all" || value === "owners" || value === "field" || value === "both") {
    return value;
  }
  return "all";
}
