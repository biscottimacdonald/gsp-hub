"use client";

import { useLocale } from "@/components/LocaleProvider";

export function PlaceholderBadge() {
  const { messages } = useLocale();
  return (
    <span className="inline-flex rounded-full border border-stone-border bg-stone px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-muted">
      {messages.common.generalGearGuide}
    </span>
  );
}
