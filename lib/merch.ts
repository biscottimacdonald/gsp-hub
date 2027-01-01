import { NAV_LINKS } from "./site";

/**
 * Merch stays hidden until the store is ready to launch.
 * Set NEXT_PUBLIC_MERCH_ENABLED=true and rebuild to show merch again.
 */
export const MERCH_ENABLED =
  process.env.NEXT_PUBLIC_MERCH_ENABLED === "true";

export function getNavLinks() {
  if (MERCH_ENABLED) return NAV_LINKS;
  return NAV_LINKS.filter((link) => link.href !== "/merch");
}
