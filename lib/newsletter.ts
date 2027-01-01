import { Resend } from "resend";
import { renderWelcomeEmail } from "@/lib/emails/welcome";
import { getReplyToEmail, getSiteUrl } from "@/lib/site";
import { getUnsubscribeApiUrl } from "@/lib/unsubscribe";
import type { NewsletterResult } from "@/lib/types";

export type NewsletterSignupInput = {
  email: string;
  tags?: string[];
  source?: string;
  productSlug?: string;
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function resendConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY &&
      process.env.RESEND_AUDIENCE_ID &&
      process.env.RESEND_FROM_EMAIL,
  );
}

function isAlreadyExistsError(error: {
  message: string;
  statusCode?: number | null;
  name?: string;
}): boolean {
  const message = error.message.toLowerCase();
  return (
    message.includes("already") ||
    message.includes("exists") ||
    error.statusCode === 409
  );
}

function isAlreadyInSegmentError(error: {
  message: string;
  statusCode?: number | null;
}): boolean {
  const message = error.message.toLowerCase();
  return (
    message.includes("already") ||
    message.includes("exists") ||
    error.statusCode === 409
  );
}

async function addExistingContactToSegment(
  resend: Resend,
  email: string,
  segmentId: string,
): Promise<NewsletterResult | null> {
  const added = await resend.contacts.segments.add({
    email,
    segmentId,
  });

  if (added.error && !isAlreadyInSegmentError(added.error)) {
    return {
      ok: false,
      mode: "live",
      message: "We could not save that signup. Please try again shortly.",
    };
  }

  const existing = await resend.contacts.get({ email });
  if (existing.error) {
    return {
      ok: false,
      mode: "live",
      message: "We could not save that signup. Please try again shortly.",
    };
  }

  // Only flip unsubscribed contacts back on when they submit the form again.
  if (existing.data?.unsubscribed) {
    const resubscribed = await resend.contacts.update({
      email,
      unsubscribed: false,
    });
    if (resubscribed.error) {
      return {
        ok: false,
        mode: "live",
        message: "We could not save that signup. Please try again shortly.",
      };
    }
  }

  return null;
}

/**
 * Newsletter provider boundary.
 * Swap this file to Beehiiv later: keep `subscribeToNewsletter` as the public API
 * and replace the Resend implementation. Optional Beehiiv env vars are documented
 * in `.env.example` for that future switch.
 */
export async function subscribeToNewsletter(
  input: NewsletterSignupInput,
): Promise<NewsletterResult> {
  const email = input.email.trim().toLowerCase();

  if (!isValidEmail(email)) {
    return {
      ok: false,
      mode: "preview",
      message: "Please enter a valid email address.",
    };
  }

  if (!resendConfigured()) {
    return {
      ok: true,
      mode: "preview",
      message:
        "Preview mode: your signup was accepted locally. Connect RESEND_API_KEY, RESEND_AUDIENCE_ID, and RESEND_FROM_EMAIL to store subscribers and send the welcome email.",
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const segmentId = process.env.RESEND_AUDIENCE_ID as string;
  const from = process.env.RESEND_FROM_EMAIL as string;
  const siteUrl = getSiteUrl();

  // RESEND_AUDIENCE_ID now holds a Resend segment ID. Contacts are global;
  // membership is assigned with `segments` instead of the deprecated audienceId.
  const contact = await resend.contacts.create({
    email,
    unsubscribed: false,
    segments: [{ id: segmentId }],
  });

  if (contact.error) {
    if (!isAlreadyExistsError(contact.error)) {
      return {
        ok: false,
        mode: "live",
        message: "We could not save that signup. Please try again shortly.",
      };
    }

    const existingResult = await addExistingContactToSegment(
      resend,
      email,
      segmentId,
    );
    if (existingResult) return existingResult;
  }

  const welcome = renderWelcomeEmail({ email, siteUrl });
  const unsubscribeApiUrl = getUnsubscribeApiUrl(email, siteUrl);
  const headers: Record<string, string> = {};
  if (unsubscribeApiUrl) {
    headers["List-Unsubscribe"] = `<${unsubscribeApiUrl}>`;
    headers["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click";
  }

  const sendResult = await resend.emails.send({
    from,
    to: email,
    replyTo: getReplyToEmail(),
    subject: welcome.subject,
    html: welcome.html,
    text: welcome.text,
    headers,
    tags: (input.tags ?? ["newsletter"]).map((tag) => ({
      name: "list",
      value: tag.slice(0, 50),
    })),
  });

  if (sendResult.error) {
    return {
      ok: true,
      mode: "live",
      message:
        "You are on the list. The welcome email could not be sent just now, but your signup was saved.",
    };
  }

  return {
    ok: true,
    mode: "live",
    message: "You are on the list. Check your inbox for a short welcome note.",
  };
}
