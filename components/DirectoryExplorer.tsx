"use client";

import { useMemo, useState } from "react";
import { DirectoryCard } from "@/components/DirectoryCard";
import { useLocale } from "@/components/LocaleProvider";
import {
  matchesAudience,
  type AudienceFilter,
} from "@/lib/audience";
import { interpolate } from "@/lib/i18n/messages";
import {
  DIRECTORY_CATEGORIES,
  DIRECTORY_REGIONS,
  type DirectoryCategorySlug,
} from "@/lib/site";
import type { DirectoryEntry } from "@/lib/types";

type DirectoryExplorerProps = {
  entries: DirectoryEntry[];
  initialCategory?: DirectoryCategorySlug | "all";
  initialAudience?: AudienceFilter;
  showRegionFilter?: boolean;
};

export function DirectoryExplorer({
  entries,
  initialCategory = "all",
  initialAudience = "all",
  showRegionFilter = false,
}: DirectoryExplorerProps) {
  const { messages } = useLocale();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<DirectoryCategorySlug | "all">(
    initialCategory,
  );
  const [audience, setAudience] = useState<AudienceFilter>(initialAudience);
  const [region, setRegion] = useState<string>("all");
  const audienceFilters: { value: AudienceFilter; label: string }[] = [
    { value: "all", label: messages.audience.all },
    { value: "owners", label: messages.audience.owners },
    { value: "field", label: messages.audience.field },
    { value: "both", label: messages.audience.both },
  ];

  const regionEnabled =
    showRegionFilter || category === "breeders-rescues" || category === "all";

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false;
      if (!matchesAudience(entry.audience, audience)) return false;
      if (
        regionEnabled &&
        region !== "all" &&
        (entry.category !== "breeders-rescues" || entry.region !== region)
      ) {
        return false;
      }
      if (!needle) return true;
      const haystack = [
        entry.title,
        entry.summary,
        entry.location ?? "",
        entry.region ?? "",
        entry.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [audience, category, entries, query, region, regionEnabled]);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <label className="block">
          <span className="sr-only">{messages.directory.search}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={messages.directory.searchPlaceholder}
            className="w-full rounded-md border border-stone-border bg-white px-3 py-2 outline-none ring-forest focus:ring-2"
          />
        </label>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={messages.audience.filter}>
          {audienceFilters.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setAudience(item.value)}
              className={`rounded-full px-3 py-1 text-sm ${
                audience === item.value
                  ? "bg-forest text-parchment"
                  : "border border-stone-border bg-white text-forest"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={messages.directory.categories}>
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-full px-3 py-1 text-sm ${
              category === "all"
                ? "bg-forest text-parchment"
                : "border border-stone-border bg-white text-forest"
            }`}
          >
            {messages.common.all}
          </button>
          {DIRECTORY_CATEGORIES.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setCategory(item.slug)}
              className={`rounded-full px-3 py-1 text-sm ${
                category === item.slug
                  ? "bg-forest text-parchment"
                  : "border border-stone-border bg-white text-forest"
              }`}
            >
              {messages.directory.category[item.slug].shortName}
            </button>
          ))}
        </div>

        {regionEnabled ? (
          <label className="flex max-w-xs flex-col gap-1 text-sm text-muted">
            {messages.directory.regionLabel}
            <select
              value={region}
              onChange={(event) => setRegion(event.target.value)}
              className="rounded-md border border-stone-border bg-white px-3 py-2 text-ink"
            >
              <option value="all">{messages.directory.allRegions}</option>
              {DIRECTORY_REGIONS.map((item) => (
                <option key={item} value={item}>
                  {messages.directory.regions[item]}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      <p className="mt-6 text-sm text-muted">
        {interpolate(
          filtered.length === 1
            ? messages.common.listing
            : messages.common.listings,
          { count: filtered.length },
        )}
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {filtered.map((entry) => (
          <DirectoryCard key={`${entry.category}-${entry.slug}`} entry={entry} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-6 rounded-lg border border-stone-border bg-white p-4 text-sm text-muted">
          {messages.directory.empty}
        </p>
      ) : null}
    </div>
  );
}
