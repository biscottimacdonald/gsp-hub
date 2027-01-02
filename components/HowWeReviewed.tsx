"use client";

import { useLocale } from "@/components/LocaleProvider";
import { HANDS_ON_REVIEWS_ENABLED } from "@/lib/hands-on-reviews";
import type { ReviewType } from "@/lib/types";

export function HowWeReviewed({ reviewType }: { reviewType: ReviewType }) {
  const { messages } = useLocale();
  let copy = messages.reviews.researchedCopy;

  if (reviewType === "hands-on") {
    copy = HANDS_ON_REVIEWS_ENABLED
      ? messages.reviews.handsOnCopy
      : messages.reviews.handsOnSoon;
  }

  if (reviewType === "reader") {
    copy = messages.reviews.readerCopy;
  }

  return (
    <aside className="rounded-xl border border-stone-border bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
        {messages.reviews.howReviewed}
      </p>
      <p className="mt-2 leading-7 text-ink">{copy}</p>
    </aside>
  );
}
