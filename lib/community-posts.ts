import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import {
  isLiveCommunityPost,
  parseCommunityPosts,
  type CommunityPost,
} from "@/lib/community";

const POSTS_PATH = path.join(
  process.cwd(),
  "content",
  "community",
  "posts.json",
);

export async function getCommunityPosts(): Promise<CommunityPost[]> {
  "use cache";
  cacheLife("max");

  const raw = await fs.readFile(POSTS_PATH, "utf8");
  return parseCommunityPosts(JSON.parse(raw) as unknown).filter(
    isLiveCommunityPost,
  );
}

export async function getFeaturedCommunityPosts(
  limit = 4,
): Promise<CommunityPost[]> {
  const posts = await getCommunityPosts();
  const featured = posts.filter((post) => post.featured);
  return (featured.length > 0 ? featured : posts).slice(0, limit);
}
