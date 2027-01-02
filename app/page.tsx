import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { HeroCarousel } from "@/components/HeroCarousel";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ProductArtwork } from "@/components/ProductArtwork";
import { SponsorSlot } from "@/components/SponsorSlot";
import { digitalProducts, getFeaturedMerch } from "@/content/merch/products";
import { PLATFORM_LABELS } from "@/lib/community";
import { getFeaturedCommunityPosts } from "@/lib/community-posts";
import { getDirectoryCounts, getHomepageGuides } from "@/lib/content";
import { MERCH_ENABLED } from "@/lib/merch";
import { DIRECTORY_CATEGORIES } from "@/lib/site";

export default async function HomePage() {
  const [counts, guides, communityPosts] = await Promise.all([
    getDirectoryCounts(),
    getHomepageGuides(4),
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
                alt="The GSP Hub emblem"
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
                For German Shorthaired Pointer people
              </p>
              <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
                A steady home base for life with a GSP, at home and in the field.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-stone sm:text-lg">
                The GSP Hub gathers practical guides, a growing directory of breeders,
                rescues, trainers, and events, and field-ready merch — without the
                noise.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/directory"
                  className="inline-flex justify-center rounded-md bg-rust px-5 py-3 text-sm font-semibold text-white"
                >
                  Explore Directory
                </Link>
                <Link
                  href="/guides"
                  className="inline-flex justify-center rounded-md border border-stone px-5 py-3 text-sm font-semibold text-parchment"
                >
                  Read Guides
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </HeroCarousel>

      <Container className="py-12">
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/owners"
            className="rounded-xl border border-stone-border bg-white p-6 hover:border-forest"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
              Everyday owners
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest">
              I live with a GSP
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Puppies, crate comfort, suburban yards, travel, health, and the
              trainers and veterinary resources that make daily life with a GSP work.
            </p>
            <p className="mt-4 text-sm font-semibold text-forest">
              Open the owner guides
            </p>
          </Link>
          <Link
            href="/field"
            className="rounded-xl border border-stone-border bg-white p-6 hover:border-forest"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
              Working and breed community
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest">
              I hunt, trial, breed or rescue
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Field work, NAVHDA and AKC events, clubs, breeders, and rescue
              resources for people who train, trial, breed, or place GSPs.
            </p>
            <p className="mt-4 text-sm font-semibold text-forest">
              Open the field guides
            </p>
          </Link>
        </div>
      </Container>

      <Container className="pb-12">
        <SponsorSlot />
      </Container>

      <Container className="pb-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl text-forest">Directory</h2>
            <p className="mt-2 text-muted">
              Find the people, places, and resources you need for life with a GSP.
            </p>
          </div>
          <Link href="/directory" className="text-sm font-semibold text-forest">
            View all
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DIRECTORY_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/directory/${category.slug}`}
              className="rounded-xl border border-stone-border bg-white p-5 hover:border-forest"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                {counts[category.slug]} listings
              </p>
              <h3 className="mt-2 font-display text-2xl text-forest">
                {category.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </Container>

      <section className="border-y border-stone-border bg-white">
        <Container className="py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl text-forest">Latest guides</h2>
              <p className="mt-2 text-muted">
                Practical pages for home life, the first year, and the long haul.
              </p>
            </div>
            <Link href="/guides" className="text-sm font-semibold text-forest">
              All guides
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="rounded-xl border border-stone-border bg-parchment p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-rust">
                  {guide.category}
                </p>
                <h3 className="mt-2 font-display text-2xl text-forest">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {guide.description}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-stone-border bg-parchment">
        <Container className="py-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
                From the Field
              </p>
              <h2 className="mt-2 font-display text-3xl text-forest">
                Community posts from GSP people
              </h2>
              <p className="mt-2 max-w-2xl text-muted">
                Field points, puppy clips, trail notes, and club or rescue spotlights.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <Link href="/community" className="text-sm font-semibold text-forest">
                Open the field wall
              </Link>
              <Link
                href="/community#share-your-gsp"
                className="text-sm font-semibold text-rust"
              >
                Submit a GSP post
              </Link>
            </div>
          </div>
          {communityPosts.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {communityPosts.map((post) => (
                <Link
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
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-stone-border bg-white p-5">
              <h3 className="font-display text-xl text-forest">Be the first to share your GSP</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Our first community posts are coming soon. Send us a public photo
                or video of your dog, and we will review it for From the Field.
              </p>
              <Link
                href="/community#share-your-gsp"
                className="mt-3 inline-block text-sm font-semibold text-rust"
              >
                Share your GSP
              </Link>
            </div>
          )}
        </Container>
      </section>

      {MERCH_ENABLED ? (
        <Container className="py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl text-forest">
                Featured merch & digital products
              </h2>
              <p className="mt-2 text-muted">
                Original GSP designs and printable planners. Coming soon — join the newsletter to hear first.
              </p>
            </div>
            <Link href="/merch" className="text-sm font-semibold text-forest">
              Shop
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {featuredMerch.map((product) => (
              <Link
                key={product.slug}
                href={`/merch/${product.slug}`}
                className="rounded-xl border border-stone-border bg-white p-4"
              >
                <ProductArtwork artwork={product.artwork} title={product.name} />
                <h3 className="mt-3 font-display text-xl text-forest">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{product.priceLabel}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-stone-border bg-stone p-5">
            <h3 className="font-display text-2xl text-forest">Digital products</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {digitalProducts.map((product) => (
                <li key={product.slug}>
                  <Link href="/merch#digital-products" className="text-forest underline">
                    {product.name}
                  </Link>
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
          <h2 className="font-display text-3xl">Join the field notes</h2>
          <p className="mt-2 max-w-2xl text-stone">
            Occasional email on training, health, directory updates, and merch
            drops. No daily noise.
          </p>
          <div className="mt-6 max-w-xl rounded-xl bg-white p-4 text-ink">
            <NewsletterForm source="homepage" />
          </div>
        </Container>
      </section>
    </main>
  );
}
