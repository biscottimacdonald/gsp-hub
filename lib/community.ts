import { asBoolean, asString, asStringArray } from "@/lib/markdown";

export const COMMUNITY_PLATFORMS = [
  "instagram",
  "tiktok",
  "x",
  "facebook",
] as const;

export type CommunityPlatform = (typeof COMMUNITY_PLATFORMS)[number];

export type CommunityPost = {
  id: string;
  platform: CommunityPlatform;
  url: string;
  authorHandle: string;
  title: string;
  caption: string;
  location?: string;
  tags: string[];
  featured?: boolean;
  isPlaceholder?: boolean;
};

export const PLATFORM_LABELS: Record<CommunityPlatform, string> = {
  instagram: "Instagram",
  tiktok: "TikTok",
  x: "X",
  facebook: "Facebook",
};

export function isCommunityPlatform(
  value: string,
): value is CommunityPlatform {
  return (COMMUNITY_PLATFORMS as readonly string[]).includes(value);
}

export function isLiveCommunityPost(post: CommunityPost): boolean {
  return !post.isPlaceholder && Boolean(post.url.trim());
}

function hostnameOf(url: URL): string {
  return url.hostname.replace(/^www\./, "").toLowerCase();
}

export function getCommunityEmbedSrc(post: CommunityPost): string | null {
  if (!isLiveCommunityPost(post)) return null;

  let parsed: URL;
  try {
    parsed = new URL(post.url);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  const host = hostnameOf(parsed);

  if (post.platform === "instagram") {
    if (host !== "instagram.com" && host !== "instagr.am") return null;
    const match = parsed.pathname.match(/^\/(p|reel|tv)\/([^/]+)/);
    if (!match) return null;
    return `https://www.instagram.com/${match[1]}/${match[2]}/embed/captioned/`;
  }

  if (post.platform === "tiktok") {
    if (host !== "tiktok.com" && host !== "vm.tiktok.com") return null;
    const match = parsed.pathname.match(/\/video\/(\d+)/);
    if (!match) return null;
    return `https://www.tiktok.com/embed/v2/${match[1]}`;
  }

  if (post.platform === "x") {
    if (host !== "x.com" && host !== "twitter.com") return null;
    const match = parsed.pathname.match(/\/status\/(\d+)/);
    if (!match) return null;
    return `https://platform.twitter.com/embed/Tweet.html?id=${match[1]}&theme=light`;
  }

  if (post.platform === "facebook") {
    if (
      host !== "facebook.com" &&
      host !== "fb.com" &&
      host !== "fb.watch" &&
      !host.endsWith(".facebook.com")
    ) {
      return null;
    }
    return `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(post.url)}&show_text=true&width=500`;
  }

  return null;
}

export function parseCommunityPosts(value: unknown): CommunityPost[] {
  if (!Array.isArray(value)) {
    throw new Error("content/community/posts.json must be an array of posts.");
  }

  return value.map((item, index) => parsePost(item, index));
}

function parsePost(value: unknown, index: number): CommunityPost {
  if (!value || typeof value !== "object") {
    throw new Error(`Community post at index ${index} is not an object.`);
  }

  const record = value as Record<string, unknown>;
  const id = asString(record.id);
  const platformValue = asString(record.platform);
  const url = asString(record.url);
  const authorHandle = asString(record.authorHandle);
  const title = asString(record.title);
  const caption = asString(record.caption);
  const location = asString(record.location) || undefined;
  const tags = asStringArray(record.tags);
  const featured = asBoolean(record.featured);
  const isPlaceholder = asBoolean(record.isPlaceholder);

  if (!id) {
    throw new Error(`Community post at index ${index} is missing id.`);
  }
  if (!isCommunityPlatform(platformValue)) {
    throw new Error(`Community post "${id}" has an unknown platform.`);
  }
  if (!authorHandle || !title || !caption) {
    throw new Error(
      `Community post "${id}" needs authorHandle, title, and caption.`,
    );
  }
  if (isPlaceholder && url.trim()) {
    throw new Error(
      `Placeholder community post "${id}" must keep url empty until a real post is ready.`,
    );
  }
  if (!isPlaceholder && !url.trim()) {
    throw new Error(`Live community post "${id}" needs a public post URL.`);
  }

  return {
    id,
    platform: platformValue,
    url,
    authorHandle,
    title,
    caption,
    location,
    tags,
    featured,
    isPlaceholder,
  };
}
