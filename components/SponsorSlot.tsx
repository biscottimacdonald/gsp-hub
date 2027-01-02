"use client";

import { LocaleLink } from "@/components/LocaleLink";
import { useLocale } from "@/components/LocaleProvider";

type SponsorSlotProps = {
  title?: string;
  description?: string;
  cta?: string;
};

export function SponsorSlot({
  title,
  description,
  cta,
}: SponsorSlotProps) {
  const { messages } = useLocale();
  return (
    <aside className="rounded-xl border border-dashed border-stone-border bg-stone px-5 py-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
        {messages.sponsor.eyebrow}
      </p>
      <h2 className="mt-2 font-display text-2xl text-forest">
        {title ?? messages.sponsor.title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        {description ?? messages.sponsor.body}
      </p>
      <LocaleLink
        href="/contact#sponsor"
        className="mt-4 inline-flex rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment hover:bg-forest-mid"
      >
        {cta ?? messages.sponsor.cta}
      </LocaleLink>
    </aside>
  );
}
