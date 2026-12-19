import { Resend } from "resend";
import { renderWelcomeEmail } from "@/lib/emails/welcome";
import { getSiteUrl } from "@/lib/site";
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
  const audienceId = process.env.RESEND_AUDIENCE_ID as string;
  const from = process.env.RESEND_FROM_EMAIL as string;

  // Resend still accepts audienceId for existing audiences; newer accounts
  // may treat this ID as a segment. Keep RESEND_AUDIENCE_ID as the env name
  // so a later Beehiiv swap stays isolated to this file.
  const contact = await resend.contacts.create({
    email,
    audienceId,
    unsubscribed: false,
  });

  if (contact.error) {
    const alreadyExists = contact.error.message
      .toLowerCase()
      .includes("already");
    if (!alreadyExists) {
      return {
        ok: false,
        mode: "live",
        message: "We could not save that signup. Please try again shortly.",
      };
    }
  }

  const welcome = renderWelcomeEmail({ email, siteUrl: getSiteUrl() });
  const sendResult = await resend.emails.send({
    from,
    to: email,
    subject: welcome.subject,
    html: welcome.html,
    text: welcome.text,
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
