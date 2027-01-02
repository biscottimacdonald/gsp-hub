/**
 * Hands-on reviews stay hidden until the owner publishes real tests.
 * Set NEXT_PUBLIC_HANDS_ON_REVIEWS_ENABLED=true and rebuild to show them.
 */
export const HANDS_ON_REVIEWS_ENABLED =
  process.env.NEXT_PUBLIC_HANDS_ON_REVIEWS_ENABLED === "true";
