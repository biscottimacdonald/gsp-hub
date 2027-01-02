"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "@/components/LocaleProvider";

type CommunityLiveFeedProps = {
  beholdFeedId?: string;
  curatorFeedId?: string;
};

declare global {
  interface Window {
    Curator?: {
      Widgets: {
        Waterfall: new (options: {
          container: string;
          feed: { id: string };
        }) => unknown;
      };
    };
  }
}

function loadStylesheet(href: string, id: string) {
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

function loadScript(src: string, id: string, type?: string): Promise<void> {
  const existing = document.getElementById(id) as HTMLScriptElement | null;
  if (existing) {
    if (existing.dataset.loaded === "true") return Promise.resolve();
    return new Promise((resolve, reject) => {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(), { once: true });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = true;
    if (type) script.type = type;
    script.addEventListener(
      "load",
      () => {
        script.dataset.loaded = "true";
        resolve();
      },
      { once: true },
    );
    script.addEventListener("error", () => reject(), { once: true });
    document.head.appendChild(script);
  });
}

export function CommunityLiveFeed({
  beholdFeedId,
  curatorFeedId,
}: CommunityLiveFeedProps) {
  const { messages } = useLocale();
  const beholdHostRef = useRef<HTMLDivElement>(null);
  const curatorReady = Boolean(curatorFeedId);

  useEffect(() => {
    if (!beholdFeedId || !beholdHostRef.current) return;

    const host = beholdHostRef.current;
    host.replaceChildren();
    const widget = document.createElement("behold-widget");
    widget.setAttribute("feed-id", beholdFeedId);
    host.appendChild(widget);

    void loadScript(
      "https://w.behold.so/widget.js",
      "behold-widget-script",
      "module",
    );
  }, [beholdFeedId]);

  useEffect(() => {
    if (!curatorFeedId) return;

    let cancelled = false;
    loadStylesheet(
      "https://cdn.curator.io/6.0/curator.embed.css",
      "curator-embed-css",
    );

    void loadScript(
      "https://cdn.curator.io/6.0/curator.embed.js",
      "curator-embed-js",
    ).then(() => {
      if (cancelled || !window.Curator) return;
      new window.Curator.Widgets.Waterfall({
        container: "#curator-feed",
        feed: { id: curatorFeedId },
      });
    });

    return () => {
      cancelled = true;
    };
  }, [curatorFeedId]);

  if (!beholdFeedId && !curatorFeedId) return null;

  return (
    <div className="space-y-8">
      {beholdFeedId ? (
        <section className="rounded-xl border border-stone-border bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
            {messages.community.liveFeed}
          </p>
          <h2 className="mt-2 font-display text-2xl text-forest">
            {messages.community.latestInstagram}
          </h2>
          <div ref={beholdHostRef} className="mt-4 min-h-40" />
        </section>
      ) : null}

      {curatorReady && curatorFeedId ? (
        <section className="rounded-xl border border-stone-border bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
            {messages.community.liveFeed}
          </p>
          <h2 className="mt-2 font-display text-2xl text-forest">
            {messages.community.latestSocial}
          </h2>
          <div id="curator-feed" className="mt-4 min-h-40">
            <a
              href="https://curator.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted underline"
            >
              {messages.community.poweredBy}
            </a>
          </div>
        </section>
      ) : null}
    </div>
  );
}
