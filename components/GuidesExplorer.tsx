"use client";

import { useMemo, useState } from "react";
import { AudienceBadge } from "@/components/AudienceBadge";
import { LocaleLink } from "@/components/LocaleLink";
import { useLocale } from "@/components/LocaleProvider";
import {
  matchesAudience,
  type AudienceFilter,
} from "@/lib/audience";
import { interpolate } from "@/lib/i18n/messages";
import type { Guide } from "@/lib/types";

export function GuidesExplorer({
  guides,
  initialAudience = "all",
}: {
  guides: Guide[];
  initialAudience?: AudienceFilter;
}) {
  const { messages } = useLocale();
  const [audience, setAudience] = useState<AudienceFilter>(initialAudience);
  const audienceFilters: { value: AudienceFilter; label: string }[] = [
    { value: "all", label: messages.audience.all },
    { value: "owners", label: messages.audience.owners },
    { value: "field", label: messages.audience.field },
    { value: "both", label: messages.audience.both },
  ];

  const filtered = useMemo(
    () => guides.filter((guide) => matchesAudience(guide.audience, audience)),
    [audience, guides],
  );

  return (
    <div>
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

      <p className="mt-6 text-sm text-muted">
        {interpolate(
          filtered.length === 1
            ? messages.common.guideCount
            : messages.common.guidesCount,
          { count: filtered.length },
        )}
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {filtered.map((guide) => (
          <LocaleLink
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="rounded-xl border border-stone-border bg-white p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                {messages.guides.categories[
                  guide.category as keyof typeof messages.guides.categories
                ] ?? guide.category}
              </p>
              <AudienceBadge audience={guide.audience} />
            </div>
            <h2 className="mt-2 font-display text-2xl text-forest">
              {guide.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {guide.description}
            </p>
          </LocaleLink>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-6 rounded-lg border border-stone-border bg-white p-4 text-sm text-muted">
          {messages.guides.empty}
        </p>
      ) : null}
    </div>
  );
}
