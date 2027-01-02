import type { Metadata } from "next";
import { CommunityFeed } from "@/components/CommunityFeed";
import { CommunityLiveFeed } from "@/components/CommunityLiveFeed";
import { CommunitySubmitForm } from "@/components/CommunitySubmitForm";
import { Container } from "@/components/Container";
import { LocaleLink } from "@/components/LocaleLink";
import { getCommunityPosts } from "@/lib/community-posts";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { locale, messages } = await resolveLocale(params);
  return localizedMetadata({
    locale,
    path: "/community",
    title: messages.community.title,
    description: messages.community.description,
    openGraphTitle: messages.community.ogTitle,
  });
}

export default async function CommunityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { messages } = await resolveLocale(params);
  const posts = await getCommunityPosts();
  const beholdFeedId = process.env.NEXT_PUBLIC_BEHOLD_FEED_ID?.trim() || "";
  const curatorFeedId = process.env.NEXT_PUBLIC_CURATOR_FEED_ID?.trim() || "";
  const hasLiveFeed = Boolean(beholdFeedId || curatorFeedId);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.community.eyebrow}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.community.heading}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          {messages.community.intro}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="#share-your-gsp"
            className="inline-flex justify-center rounded-md bg-rust px-5 py-3 text-sm font-semibold text-white"
          >
            {messages.community.submit}
          </a>
          <LocaleLink
            href="/contact"
            className="inline-flex justify-center rounded-md border border-stone-border px-5 py-3 text-sm font-semibold text-forest"
          >
            {messages.community.contact}
          </LocaleLink>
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
        ) : null}

        <section
          id="share-your-gsp"
          className="mt-12 scroll-mt-24 rounded-xl border border-stone-border bg-white p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
            {messages.community.shareEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl text-forest">
            {messages.community.shareTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            {messages.community.shareBody}
          </p>
          <div className="mt-6 max-w-xl">
            <CommunitySubmitForm />
          </div>
        </section>
      </Container>
    </main>
  );
}
