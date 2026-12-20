import type { Metadata } from "next";
import Link from "next/link";
import { CommunityFeed } from "@/components/CommunityFeed";
import {
  CommunityFeedSetupCard,
  CommunityLiveFeed,
} from "@/components/CommunityLiveFeed";
import { CommunitySubmitForm } from "@/components/CommunitySubmitForm";
import { Container } from "@/components/Container";
import { getCommunityPosts } from "@/lib/community-posts";

export const metadata: Metadata = {
  title: "From the Field · Community",
  description:
    "Curated German Shorthaired Pointer posts from Instagram, TikTok, X, and Facebook, plus a place to share your own GSP from the field.",
  openGraph: {
    title: "From the Field · Community",
    description:
      "Curated German Shorthaired Pointer posts from Instagram, TikTok, X, and Facebook, plus a place to share your own GSP from the field.",
  },
};

export default async function CommunityPage() {
  const posts = await getCommunityPosts();
  const beholdFeedId = process.env.NEXT_PUBLIC_BEHOLD_FEED_ID?.trim() || "";
  const curatorFeedId = process.env.NEXT_PUBLIC_CURATOR_FEED_ID?.trim() || "";
  const hasLiveFeed = Boolean(beholdFeedId || curatorFeedId);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          From the Field
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          Community posts from GSP people
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          A curated wall of field points, puppy clips, trail notes, and club or
          rescue spotlights. Cards stay light until you choose to load a post
          embed. Sample slots stay empty until a real public URL is added.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="#share-your-gsp"
            className="inline-flex justify-center rounded-md bg-rust px-5 py-3 text-sm font-semibold text-white"
          >
            Submit a GSP post
          </a>
          <Link
            href="/contact"
            className="inline-flex justify-center rounded-md border border-stone-border px-5 py-3 text-sm font-semibold text-forest"
          >
            Contact The GSP Hub
          </Link>
        </div>

        <div className="mt-10">
          <CommunityFeed posts={posts} />
        </div>

        {hasLiveFeed ? (
          <div className="mt-10">
            <CommunityLiveFeed
              beholdFeedId={beholdFeedId || undefined}
              curatorFeedId={curatorFeedId || undefined}
            />
          </div>
        ) : (
          <div className="mt-10">
            <CommunityFeedSetupCard />
          </div>
        )}

        <section
          id="share-your-gsp"
          className="mt-12 scroll-mt-24 rounded-xl border border-stone-border bg-white p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
            Share Your GSP
          </p>
          <h2 className="mt-2 font-display text-3xl text-forest">
            Send a post for the field wall
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Share a public Instagram, TikTok, X, or Facebook post. We review
            submissions before they appear here. Email is required so we can
            follow up, matching the contact form.
          </p>
          <div className="mt-6 max-w-xl">
            <CommunitySubmitForm />
          </div>
        </section>
      </Container>
    </main>
  );
}
