"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { interpolate } from "@/lib/i18n/messages";
import {
  COMMUNITY_PLATFORMS,
  PLATFORM_LABELS,
  getCommunityEmbedSrc,
  isLiveCommunityPost,
  type CommunityPlatform,
  type CommunityPost,
} from "@/lib/community";

type Filter = "all" | CommunityPlatform;

function embedHeight(platform: CommunityPlatform): number {
  if (platform === "tiktok") return 740;
  if (platform === "instagram") return 560;
  if (platform === "facebook") return 520;
  return 420;
}

function CommunityCard({ post }: { post: CommunityPost }) {
  const { messages } = useLocale();
  const [embedOpen, setEmbedOpen] = useState(false);
  const live = isLiveCommunityPost(post);
  const embedSrc = live ? getCommunityEmbedSrc(post) : null;
  const platformLabel = PLATFORM_LABELS[post.platform];

  return (
    <article className="flex h-full flex-col rounded-xl border border-stone-border bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-forest px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-parchment">
          {platformLabel}
        </span>
      </div>

      <h3 className="mt-3 font-display text-2xl text-forest">{post.title}</h3>
      <p className="mt-1 text-sm font-semibold text-rust">{post.authorHandle}</p>
      {post.location ? (
        <p className="mt-1 text-xs text-muted">{post.location}</p>
      ) : null}
      <p className="mt-3 flex-1 text-sm leading-6 text-muted">{post.caption}</p>

      {post.tags.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-stone-border bg-parchment px-2 py-0.5 text-[11px] uppercase tracking-wide text-forest"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      {live ? (
        <div className="mt-4 flex flex-col gap-3">
          <div className="flex flex-wrap gap-3">
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-forest hover:underline"
            >
              {interpolate(messages.community.viewOn, { platform: platformLabel })}
            </a>
            {embedSrc ? (
              <button
                type="button"
                onClick={() => setEmbedOpen(true)}
                className="rounded-md border border-forest px-3 py-1.5 text-sm font-semibold text-forest"
              >
                {embedOpen ? messages.community.embedLoaded : messages.community.loadEmbed}
              </button>
            ) : null}
          </div>
          {embedOpen && embedSrc ? (
            <iframe
              src={embedSrc}
              title={interpolate(messages.community.embedTitle, {
                platform: platformLabel,
                handle: post.authorHandle,
              })}
              className="w-full rounded-lg border border-stone-border bg-parchment"
              style={{ height: embedHeight(post.platform) }}
              loading="lazy"
              allow="encrypted-media; clipboard-write; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : null}
        </div>
      ) : (
        <p className="mt-4 text-sm text-muted">
          {messages.community.shareMoment}{" "}
          <a href="#share-your-gsp" className="font-semibold text-forest underline">
            {messages.community.submit}
          </a>
          .
        </p>
      )}
    </article>
  );
}

export function CommunityFeed({ posts }: { posts: CommunityPost[] }) {
  const { messages } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: messages.common.all },
    ...COMMUNITY_PLATFORMS.map((platform) => ({
      value: platform,
      label: PLATFORM_LABELS[platform],
    })),
  ];

  const filtered = useMemo(() => {
    if (filter === "all") return posts;
    return posts.filter((post) => post.platform === filter);
  }, [filter, posts]);

  if (posts.length === 0) {
    return (
      <div className="rounded-xl border border-stone-border bg-white p-5">
        <h2 className="font-display text-2xl text-forest">
          {messages.community.emptyTitle}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          {messages.community.emptyBody}
        </p>
        <a
          href="#share-your-gsp"
          className="mt-3 inline-block text-sm font-semibold text-rust underline"
        >
          {messages.community.submit}
        </a>
      </div>
    );
  }

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label={messages.community.filterAria}
      >
        {filters.map((item) => {
          const active = filter === item.value;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.value)}
              className={`rounded-full px-3 py-1 text-sm ${
                active
                  ? "bg-forest text-parchment"
                  : "border border-stone-border bg-white text-forest"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.map((post) => (
            <CommunityCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-xl border border-stone-border bg-white p-5 text-sm text-muted">
          {messages.community.noPlatform}
        </p>
      )}
    </div>
  );
}
