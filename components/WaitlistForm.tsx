"use client";

import { NewsletterForm } from "@/components/NewsletterForm";
import { useLocale } from "@/components/LocaleProvider";
import { interpolate } from "@/lib/i18n/messages";

export function WaitlistForm({
  productSlug,
  productName,
}: {
  productSlug: string;
  productName: string;
}) {
  const { messages } = useLocale();
  return (
    <div className="rounded-lg border border-stone-border bg-stone p-4">
      <p className="text-sm font-semibold text-forest">
        {messages.merch.comingSoon}
      </p>
      <p className="mt-1 text-sm text-muted">
        {interpolate(messages.merch.waitlist, { product: productName })}
      </p>
      <div className="mt-3">
        <NewsletterForm
          source="merch-waitlist"
          tags={["merch-waitlist", productSlug]}
          productSlug={productSlug}
          submitLabel={messages.merch.joinWaitlist}
          compact
        />
      </div>
    </div>
  );
}
