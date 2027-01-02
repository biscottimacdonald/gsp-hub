"use client";

import { useLocale } from "@/components/LocaleProvider";
import type { Audience } from "@/lib/audience";

export function AudienceBadge({ audience }: { audience: Audience }) {
  const { messages } = useLocale();
  return (
    <span className="inline-flex rounded-full border border-stone-border bg-stone px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-muted">
      {messages.audience[audience]}
    </span>
  );
}
