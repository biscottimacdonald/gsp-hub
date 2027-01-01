import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/Container";
import { ProductCard } from "@/components/ProductCard";
import { WaitlistForm } from "@/components/WaitlistForm";
import { digitalProducts, merchProducts } from "@/content/merch/products";
import { MERCH_ENABLED } from "@/lib/merch";
import { getStripePaymentLink } from "@/lib/payments";

export const metadata: Metadata = {
  title: "Merch & Digital Products",
  description:
    "Original GSP apparel and printable training guides and planners. Coming soon to The GSP Hub; join the newsletter to hear first.",
  openGraph: {
    title: "The GSP Hub Merch",
    description:
      "Original GSP apparel and printable training guides and planners. Coming soon to The GSP Hub; join the newsletter to hear first.",
  },
};

export default function MerchPage() {
  if (!MERCH_ENABLED) redirect("/");

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Merch
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          Field-ready apparel and printable planners
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          Original GSP designs for tees, hoodies, and hats. Coming soon — join the newsletter to hear first.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {merchProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <section id="digital-products" className="mt-16 scroll-mt-24">
          <h2 className="font-display text-3xl text-forest">Digital products</h2>
          <p className="mt-2 max-w-3xl text-muted">
            Printable checklists and planners for new owners and hunting season.
            Coming soon — join the newsletter to hear first.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {digitalProducts.map((product) => {
              const checkoutUrl = getStripePaymentLink(
                product.stripePaymentLinkUrl,
              );
              return (
                <article
                  key={product.slug}
                  className="flex h-full flex-col rounded-xl border border-stone-border bg-white p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                    {product.format}
                  </p>
                  <h3 className="mt-2 font-display text-xl text-forest">
                    {product.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                    {product.description}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-forest">
                    {product.priceLabel}
                  </p>
                  <div className="mt-4">
                    {checkoutUrl ? (
                      <a
                        href={checkoutUrl}
                        className="inline-flex rounded-md bg-rust px-4 py-2 text-sm font-semibold text-white"
                      >
                        Buy now
                      </a>
                    ) : (
                      <WaitlistForm
                        productSlug={product.slug}
                        productName={product.name}
                      />
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </Container>
    </main>
  );
}
