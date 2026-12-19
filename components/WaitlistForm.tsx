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
        Coming Soon — Join Drop Waitlist
      </p>
      <p className="mt-1 text-sm text-muted">
        Leave your email and we will note interest in {productName}.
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
