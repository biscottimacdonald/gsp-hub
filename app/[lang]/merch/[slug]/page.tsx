import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Container } from "@/components/Container";
import { LocaleLink } from "@/components/LocaleLink";
import { ProductArtwork } from "@/components/ProductArtwork";
import { WaitlistForm } from "@/components/WaitlistForm";
import { getMerchProduct, merchProducts } from "@/content/merch/products";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { localePath } from "@/lib/i18n/paths";
import { resolveLocale } from "@/lib/i18n/page";
import { MERCH_ENABLED } from "@/lib/merch";
import { getStripePaymentLink } from "@/lib/payments";

export async function generateStaticParams() {
  return merchProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const { locale, messages } = await resolveLocale(Promise.resolve({ lang }));
  const product = getMerchProduct(slug);
  if (!product) return { title: messages.merch.fallback };
  return localizedMetadata({
    locale,
    path: `/merch/${product.slug}`,
    title: product.name,
    description: product.description,
  });
}

export default async function MerchProductPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const { locale, messages } = await resolveLocale(Promise.resolve({ lang }));
  if (!MERCH_ENABLED) redirect(localePath(locale, "/"));

  const product = getMerchProduct(slug);
  if (!product) notFound();

  const checkoutUrl = getStripePaymentLink(product.stripePaymentLinkUrl);

  return (
    <main>
      <Container className="py-12">
        <p className="text-sm text-muted">
          <LocaleLink href="/merch" className="hover:underline">
            {messages.nav.merch}
          </LocaleLink>
        </p>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <ProductArtwork artwork={product.artwork} title={product.name} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-rust">
              {product.category}
            </p>
            <h1 className="mt-2 font-display text-4xl text-forest">
              {product.name}
            </h1>
            <p className="mt-3 text-muted">{product.description}</p>
            <p className="mt-4 text-lg font-semibold text-forest">
              {product.priceLabel}
            </p>
            <dl className="mt-6 space-y-2 text-sm">
              <div>
                <dt className="font-semibold text-forest">{messages.merch.sizes}</dt>
                <dd className="text-muted">{product.sizes.join(", ")}</dd>
              </div>
              <div>
                <dt className="font-semibold text-forest">{messages.merch.colors}</dt>
                <dd className="text-muted">{product.colors.join(", ")}</dd>
              </div>
            </dl>
            <div className="mt-6">
              {checkoutUrl ? (
                <a
                  href={checkoutUrl}
                  className="inline-flex rounded-md bg-rust px-4 py-2 text-sm font-semibold text-white"
                >
                  {messages.merch.buy}
                </a>
              ) : (
                <WaitlistForm
                  productSlug={product.slug}
                  productName={product.name}
                />
              )}
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
