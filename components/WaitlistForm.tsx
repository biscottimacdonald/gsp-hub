import { NewsletterForm } from "@/components/NewsletterForm";

export function WaitlistForm({
  productSlug,
  productName,
}: {
  productSlug: string;
  productName: string;
}) {
  return (
    <div className="rounded-lg border border-stone-border bg-stone p-4">
      <p className="text-sm font-semibold text-forest">
        Coming soon
      </p>
      <p className="mt-1 text-sm text-muted">
        Join the newsletter to hear first when {productName} is available.
      </p>
      <div className="mt-3">
        <NewsletterForm
          source="merch-waitlist"
          tags={["merch-waitlist", productSlug]}
          productSlug={productSlug}
          submitLabel="Join waitlist"
          compact
        />
      </div>
    </div>
  );
}
