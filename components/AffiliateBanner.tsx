"use client";

import { useLocale } from "@/components/LocaleProvider";

export function AffiliateBanner() {
  const { messages } = useLocale();
  return (
    <div className="rounded-lg border border-stone-border bg-stone px-4 py-3 text-sm leading-6 text-muted">
      <strong className="text-forest">{messages.affiliateBanner.title}</strong>{" "}
      {messages.affiliateBanner.body}
    </div>
  );
}
