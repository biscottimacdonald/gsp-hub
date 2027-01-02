"use client";

import { useLocale } from "@/components/LocaleProvider";
import { interpolate } from "@/lib/i18n/messages";
import type { Review } from "@/lib/types";

export function ReviewDisclosure({ review }: { review: Review }) {
  const { messages } = useLocale();
  const notes = [
    review.affiliateLinks
      ? messages.reviews.affiliateYes
      : messages.reviews.affiliateNo,
    review.freeSample ? messages.reviews.sampleYes : messages.reviews.sampleNo,
    review.sponsored
      ? interpolate(messages.reviews.sponsoredYes, {
          by: review.sponsorName
            ? interpolate(messages.reviews.sponsoredBy, {
                name: review.sponsorName,
              })
            : "",
        })
      : messages.reviews.sponsoredNo,
  ];

  return (
    <aside className="rounded-xl border border-stone-border bg-stone p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
        {messages.reviews.disclosure}
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-6 text-muted">
        {messages.reviews.disclosureFooter}
      </p>
    </aside>
  );
}
