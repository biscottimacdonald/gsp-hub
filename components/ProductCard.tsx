"use client";

import { LocaleLink } from "@/components/LocaleLink";
import { ProductArtwork } from "@/components/ProductArtwork";
import { WaitlistForm } from "@/components/WaitlistForm";
import { useLocale } from "@/components/LocaleProvider";
import type { MerchProduct } from "@/content/merch/products";
import { getStripePaymentLink } from "@/lib/payments";

export function ProductCard({ product }: { product: MerchProduct }) {
  const { messages } = useLocale();
  const checkoutUrl = getStripePaymentLink(product.stripePaymentLinkUrl);

  return (
    <article className="flex h-full flex-col rounded-xl border border-stone-border bg-white p-4">
      <ProductArtwork artwork={product.artwork} title={product.name} />
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-rust">
        {product.category}
      </p>
      <h3 className="mt-1 font-display text-xl text-forest">
        <LocaleLink href={`/merch/${product.slug}`}>{product.name}</LocaleLink>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">
        {product.description}
      </p>
      <p className="mt-3 text-sm font-semibold text-forest">{product.priceLabel}</p>
      <div className="mt-4">
        {checkoutUrl ? (
          <a
            href={checkoutUrl}
            className="inline-flex rounded-md bg-rust px-4 py-2 text-sm font-semibold text-white"
          >
            {messages.merch.buy}
          </a>
        ) : (
          <WaitlistForm productSlug={product.slug} productName={product.name} />
        )}
      </div>
    </article>
  );
}
