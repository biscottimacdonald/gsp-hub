import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { HeroCarousel } from "@/components/HeroCarousel";
import { LocaleLink } from "@/components/LocaleLink";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ProductArtwork } from "@/components/ProductArtwork";
import { SponsorSlot } from "@/components/SponsorSlot";
import { digitalProducts, getFeaturedMerch } from "@/content/merch/products";
import { PLATFORM_LABELS } from "@/lib/community";
import { getFeaturedCommunityPosts } from "@/lib/community-posts";
import { getDirectoryCounts, getHomepageGuides } from "@/lib/content";
import { interpolate } from "@/lib/i18n/messages";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";
import { MERCH_ENABLED } from "@/lib/merch";
import { DIRECTORY_CATEGORIES } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { locale, messages } = await resolveLocale(params);
  return localizedMetadata({
    locale,
    path: "/",
    title: messages.meta.homeTitle,
    description: messages.meta.siteDescription,
    openGraphTitle: messages.meta.homeTitle,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { locale, messages } = await resolveLocale(params);
  const [counts, guides, communityPosts] = await Promise.all([
    getDirectoryCounts(),
    getHomepageGuides(4, locale),
    getFeaturedCommunityPosts(4),
  ]);
  const featuredMerch = getFeaturedMerch(3);

  return (
    <main>
      <HeroCarousel>
        <Container className="py-8 sm:py-14 lg:py-16 xl:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-14">
            <div className="flex justify-center lg:justify-start">
              <Image
                src="/gsp-hub-logo.png"
                alt={messages.common.emblemAlt}
                width={384}
                height={384}
                sizes="(min-width: 1280px) 384px, (min-width: 1024px) 320px, (min-width: 640px) 256px, 208px"
                className="h-52 w-52 shrink-0 object-contain drop-shadow-2xl sm:h-64 sm:w-64 lg:h-80 lg:w-80 xl:h-96 xl:w-96"
                preload
                fetchPriority="high"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">
                {messages.home.eyebrow}
              </p>
              <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
                {messages.home.headline}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-stone sm:text-lg">
                {MERCH_ENABLED ? messages.home.intro : messages.home.introNoMerch}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <LocaleLink
                  href="/directory"
                  className="inline-flex justify-center rounded-md bg-rust px-5 py-3 text-sm font-semibold text-white"
                >
                  {messages.home.exploreDirectory}
                </LocaleLink>
                <LocaleLink
                  href="/guides"
                  className="inline-flex justify-center rounded-md border border-stone px-5 py-3 text-sm font-semibold text-parchment"
                >
                  {messages.home.readGuides}
                </LocaleLink>
              </div>
            </div>
          </div>
        </Container>
      </HeroCarousel>

      <Container className="py-12">
        <div className="grid gap-4 md:grid-cols-2">
          <LocaleLink
            href="/owners"
            className="rounded-xl border border-stone-border bg-white p-6 hover:border-forest"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
              {messages.home.ownersEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest">
              {messages.home.ownersTitle}
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              {messages.home.ownersBody}
            </p>
            <p className="mt-4 text-sm font-semibold text-forest">
              {messages.home.ownersCta}
            </p>
          </LocaleLink>
          <LocaleLink
            href="/field"
            className="rounded-xl border border-stone-border bg-white p-6 hover:border-forest"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
              {messages.home.fieldEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest">
              {messages.home.fieldTitle}
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              {messages.home.fieldBody}
            </p>
            <p className="mt-4 text-sm font-semibold text-forest">
              {messages.home.fieldCta}
            </p>
          </LocaleLink>
        </div>
      </Container>

      <Container className="pb-12">
        <SponsorSlot />
      </Container>

      <Container className="pb-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl text-forest">{messages.home.directoryTitle}</h2>
            <p className="mt-2 text-muted">
              {messages.home.directoryBody}
            </p>
          </div>
          <LocaleLink href="/directory" className="text-sm font-semibold text-forest">
            {messages.common.viewAll}
          </LocaleLink>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DIRECTORY_CATEGORIES.map((category) => (
            <LocaleLink
              key={category.slug}
              href={`/directory/${category.slug}`}
              className="rounded-xl border border-stone-border bg-white p-5 hover:border-forest"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                {interpolate(
                  counts[category.slug] === 1
                    ? messages.common.listing
                    : messages.common.listings,
                  { count: counts[category.slug] },
                )}
              </p>
              <h3 className="mt-2 font-display text-2xl text-forest">
                {messages.directory.category[category.slug].name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {messages.directory.category[category.slug].description}
              </p>
            </LocaleLink>
          ))}
        </div>
      </Container>

      <section className="border-y border-stone-border bg-white">
        <Container className="py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl text-forest">{messages.home.guidesTitle}</h2>
              <p className="mt-2 text-muted">
                {messages.home.guidesBody}
              </p>
            </div>
            <LocaleLink href="/guides" className="text-sm font-semibold text-forest">
              {messages.home.allGuides}
            </LocaleLink>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {guides.map((guide) => (
              <LocaleLink
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="rounded-xl border border-stone-border bg-parchment p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                  {messages.guides.categories[
                    guide.category as keyof typeof messages.guides.categories
                  ] ?? guide.category}
                </p>
                <h3 className="mt-2 font-display text-2xl text-forest">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {guide.description}
                </p>
              </LocaleLink>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-stone-border bg-parchment">
        <Container className="py-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
                {messages.home.communityEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl text-forest">
                {messages.home.communityTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-muted">
                {messages.home.communityBody}
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <LocaleLink href="/community" className="text-sm font-semibold text-forest">
                {messages.home.openFieldWall}
              </LocaleLink>
              <LocaleLink
                href="/community#share-your-gsp"
                className="text-sm font-semibold text-rust"
              >
                {messages.home.submitPost}
              </LocaleLink>
            </div>
          </div>
          {communityPosts.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {communityPosts.map((post) => (
                <LocaleLink
                  key={post.id}
                  href="/community"
                  className="rounded-xl border border-stone-border bg-white p-5 hover:border-forest"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                    {PLATFORM_LABELS[post.platform]}
                  </p>
                  <h3 className="mt-2 font-display text-xl text-forest">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{post.caption}</p>
                </LocaleLink>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-stone-border bg-white p-5">
              <h3 className="font-display text-xl text-forest">{messages.home.firstShareTitle}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {messages.home.firstShareBody}
              </p>
              <LocaleLink
                href="/community#share-your-gsp"
                className="mt-3 inline-block text-sm font-semibold text-rust"
              >
                {messages.home.shareYourGsp}
              </LocaleLink>
            </div>
          )}
        </Container>
      </section>

      {MERCH_ENABLED ? (
        <Container className="py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl text-forest">
                {messages.home.merchTitle}
              </h2>
              <p className="mt-2 text-muted">
                {messages.home.merchBody}
              </p>
            </div>
            <LocaleLink href="/merch" className="text-sm font-semibold text-forest">
              {messages.home.shop}
            </LocaleLink>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {featuredMerch.map((product) => (
              <LocaleLink
                key={product.slug}
                href={`/merch/${product.slug}`}
                className="rounded-xl border border-stone-border bg-white p-4"
              >
                <ProductArtwork artwork={product.artwork} title={product.name} />
                <h3 className="mt-3 font-display text-xl text-forest">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{product.priceLabel}</p>
              </LocaleLink>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-stone-border bg-stone p-5">
            <h3 className="font-display text-2xl text-forest">{messages.home.digitalProducts}</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {digitalProducts.map((product) => (
                <li key={product.slug}>
                  <LocaleLink href="/merch#digital-products" className="text-forest underline">
                    {product.name}
                  </LocaleLink>
                  {" — "}
                  {product.description}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      ) : null}

      <section className="border-t border-stone-border bg-forest text-parchment">
        <Container className="py-12">
          <h2 className="font-display text-3xl">{messages.home.joinTitle}</h2>
          <p className="mt-2 max-w-2xl text-stone">
            {MERCH_ENABLED ? messages.home.joinBody : messages.home.joinBodyNoMerch}
          </p>
          <div className="mt-6 max-w-xl rounded-xl bg-white p-4 text-ink">
            <NewsletterForm source="homepage" />
          </div>
        </Container>
      </section>
    </main>
  );
}
