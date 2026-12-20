import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { ProductArtwork } from "@/components/ProductArtwork";
import { WaitlistForm } from "@/components/WaitlistForm";
import { getMerchProduct, merchProducts } from "@/content/merch/products";
import { getStripePaymentLink } from "@/lib/payments";

export async function generateStaticParams() {
  return merchProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getMerchProduct(slug);
  if (!product) return { title: "Merch" };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} · The GSP Hub`,
      description: product.description,
    },
  };
}

export default async function MerchProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getMerchProduct(slug);
  if (!product) notFound();

  const checkoutUrl = getStripePaymentLink(product.stripePaymentLinkUrl);

  return (
    <main>
      <Container className="py-12">
        <p className="text-sm text-muted">
          <Link href="/merch" className="hover:underline">
            Merch
          </Link>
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
                <dt className="font-semibold text-forest">Sizes</dt>
                <dd className="text-muted">{product.sizes.join(", ")}</dd>
              </div>
              <div>
                <dt className="font-semibold text-forest">Colors</dt>
                <dd className="text-muted">{product.colors.join(", ")}</dd>
              </div>
              <div>
                <dt className="font-semibold text-forest">POD</dt>
                <dd className="text-muted">
                  {product.podProvider} · {product.podSku}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-sm leading-6 text-muted">
              {product.designNotes}
            </p>
            <div className="mt-6">
              {checkoutUrl ? (
                <a
                  href={checkoutUrl}
                  className="inline-flex rounded-md bg-rust px-4 py-2 text-sm font-semibold text-white"
                >
                  Buy with Stripe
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
