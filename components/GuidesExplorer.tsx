"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AudienceBadge } from "@/components/AudienceBadge";
import {
  AUDIENCE_FILTERS,
  matchesAudience,
  type AudienceFilter,
} from "@/lib/audience";
import type { Guide } from "@/lib/types";

export function GuidesExplorer({
  guides,
  initialAudience = "all",
}: {
  guides: Guide[];
  initialAudience?: AudienceFilter;
}) {
  const [audience, setAudience] = useState<AudienceFilter>(initialAudience);

  const filtered = useMemo(
    () => guides.filter((guide) => matchesAudience(guide.audience, audience)),
    [audience, guides],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Audience">
        {AUDIENCE_FILTERS.map((item) => (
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

      <p className="mt-6 text-sm text-muted">
        {filtered.length} guide{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {filtered.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="rounded-xl border border-stone-border bg-white p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                {guide.category}
              </p>
              <AudienceBadge audience={guide.audience} />
            </div>
            <h2 className="mt-2 font-display text-2xl text-forest">
              {guide.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {guide.description}
            </p>
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-6 rounded-lg border border-stone-border bg-white p-4 text-sm text-muted">
          No guides match that audience yet. Try All or another filter.
        </p>
      ) : null}
    </div>
  );
}
