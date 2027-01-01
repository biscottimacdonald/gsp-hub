import { createHmac, timingSafeEqual } from "node:crypto";
import { Resend } from "resend";
import { getSiteUrl } from "@/lib/site";

const UNSUBSCRIBE_SECRET_LABEL = "gsp-hub-newsletter-unsubscribe";

export type UnsubscribeTokenInput = {
  email: string;
  token: string;
};

export type UnsubscribeResult = {
  ok: boolean;
  mode: "live" | "preview";
  message: string;
};

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Prefer NEWSLETTER_UNSUBSCRIBE_SECRET. When it is unset, derive a server-only
 * key from RESEND_API_KEY so unsubscribe links work without a new env var.
 */
export function getUnsubscribeSecret(): string | null {
  const explicit = process.env.NEWSLETTER_UNSUBSCRIBE_SECRET?.trim();
  if (explicit) return explicit;

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;

  return createHmac("sha256", apiKey)
    .update(UNSUBSCRIBE_SECRET_LABEL)
    .digest("hex");
}

export function createUnsubscribeToken(email: string): string | null {
  const secret = getUnsubscribeSecret();
  if (!secret) return null;

  return createHmac("sha256", secret)
    .update(normalizeEmail(email))
    .digest("hex");
}

export function verifyUnsubscribeToken(email: string, token: string): boolean {
  const expected = createUnsubscribeToken(email);
  if (!expected || !token) return false;

  const expectedBuffer = Buffer.from(expected, "utf8");
  const providedBuffer = Buffer.from(token, "utf8");
  if (expectedBuffer.length !== providedBuffer.length) return false;

  return timingSafeEqual(expectedBuffer, providedBuffer);
}

export function getUnsubscribePageUrl(
  email: string,
  siteUrl = getSiteUrl(),
): string | null {
  const token = createUnsubscribeToken(email);
  if (!token) return null;

  const url = new URL("/unsubscribe", `${siteUrl.replace(/\/$/, "")}/`);
  url.searchParams.set("email", normalizeEmail(email));
  url.searchParams.set("token", token);
  return url.toString();
}

export function getUnsubscribeApiUrl(
  email: string,
  siteUrl = getSiteUrl(),
): string | null {
  const token = createUnsubscribeToken(email);
  if (!token) return null;

  const url = new URL("/api/unsubscribe", `${siteUrl.replace(/\/$/, "")}/`);
  url.searchParams.set("email", normalizeEmail(email));
  url.searchParams.set("token", token);
  return url.toString();
}

export function parseUnsubscribeParams(input: {
  email?: string | null;
  token?: string | null;
}): UnsubscribeTokenInput | null {
  const email = input.email ? normalizeEmail(input.email) : "";
  const token = input.token?.trim() ?? "";

  if (!email || !token || !isValidEmail(email)) return null;
  if (!verifyUnsubscribeToken(email, token)) return null;

  return { email, token };
}

export async function unsubscribeContact(
  email: string,
): Promise<UnsubscribeResult> {
  const normalized = normalizeEmail(email);

  if (!process.env.RESEND_API_KEY) {
    return {
      ok: false,
      mode: "preview",
      message:
        "We could not update your subscription right now. Please try the link again later, or email hello@thegsphub.com and we will remove you.",
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const update = await resend.contacts.update({
    email: normalized,
    unsubscribed: true,
  });

  if (update.error) {
    return {
      ok: false,
      mode: "live",
      message:
        "We could not update that subscription just now. Please try the link again shortly.",
    };
  }

  return {
    ok: true,
    mode: "live",
    message: "You are unsubscribed from The GSP Hub field notes.",
  };
}

export async function processUnsubscribeRequest(input: {
  email?: string | null;
  token?: string | null;
}): Promise<UnsubscribeResult> {
  const parsed = parseUnsubscribeParams(input);
  if (!parsed) {
    return {
      ok: false,
      mode: process.env.RESEND_API_KEY ? "live" : "preview",
      message:
        "This unsubscribe link is invalid or incomplete. Use the link from a GSP Hub email, or reply to a recent message and we will remove you.",
    };
  }

  return unsubscribeContact(parsed.email);
}
