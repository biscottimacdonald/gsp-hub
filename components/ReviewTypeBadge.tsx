"use client";

import { useLocale } from "@/components/LocaleProvider";
import type { ReviewType } from "@/lib/types";

export function ReviewTypeBadge({ reviewType }: { reviewType: ReviewType }) {
  const { messages } = useLocale();
  return (
    <span className="inline-flex rounded-full border border-stone-border bg-stone px-2.5 py-0.5 text-xs font-semibold text-forest">
      {messages.reviews.types[reviewType]}
    </span>
  );
}
