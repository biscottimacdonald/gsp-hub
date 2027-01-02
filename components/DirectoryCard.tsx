"use client";

import { AudienceBadge } from "@/components/AudienceBadge";
import { LocaleLink } from "@/components/LocaleLink";
import { PlaceholderBadge } from "@/components/PlaceholderBadge";
import { useLocale } from "@/components/LocaleProvider";
import { interpolate } from "@/lib/i18n/messages";
import type { DirectoryEntry } from "@/lib/types";

export function DirectoryCard({ entry }: { entry: DirectoryEntry }) {
  const { messages } = useLocale();
  const category = messages.directory.category[entry.category];

  return (
    <article className="flex h-full flex-col rounded-xl border border-stone-border bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-rust">
          {category.shortName}
        </span>
        {entry.region ? (
          <span className="text-xs text-muted">
            {messages.directory.regions[entry.region]}
          </span>
        ) : null}
        <AudienceBadge audience={entry.audience} />
        {entry.isPlaceholder ? <PlaceholderBadge /> : null}
      </div>
      <h3 className="mt-3 font-display text-xl text-forest">
        <LocaleLink href={`/directory/${entry.category}/${entry.slug}`}>
          {entry.title}
        </LocaleLink>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{entry.summary}</p>
      {entry.bestFor || entry.priceRange ? (
        <p className="mt-3 text-xs text-muted">
          {entry.bestFor
            ? interpolate(messages.common.bestForLabel, { value: entry.bestFor })
            : null}
          {entry.bestFor && entry.priceRange ? " · " : null}
          {entry.priceRange ? entry.priceRange : null}
        </p>
      ) : null}
      <LocaleLink
        href={`/directory/${entry.category}/${entry.slug}`}
        className="mt-4 text-sm font-semibold text-forest hover:underline"
      >
        {messages.common.viewListing}
      </LocaleLink>
    </article>
  );
}
