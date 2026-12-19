export function getStripePaymentLink(
  stripePaymentLinkUrl?: string | null,
): string | null {
  if (!stripePaymentLinkUrl) return null;
  const trimmed = stripePaymentLinkUrl.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function isStripeConfigured(): boolean {
  return Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  );
}
