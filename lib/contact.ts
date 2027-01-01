import { Resend } from "resend";
import type { ContactResult, InquiryType } from "@/lib/types";

export type ContactInput = {
  name: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
};

export type ReaderReviewInput = {
  product: string;
  brand: string;
  category: string;
  howLongUsed: string;
  dogAge: string;
  dogWeight: string;
  reviewText: string;
  name: string;
  email: string;
  consent: boolean;
  honeypot: string;
};

const INQUIRY_LABELS: Record<InquiryType, string> = {
  sponsor: "Sponsorship",
  directory: "Directory Submission",
  merch: "Merch/Collab",
  general: "General",
};

export function isInquiryType(value: string): value is InquiryType {
  return value in INQUIRY_LABELS;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function contactConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY &&
      process.env.RESEND_FROM_EMAIL &&
      process.env.CONTACT_TO_EMAIL,
  );
}

export async function submitContactInquiry(
  input: ContactInput,
): Promise<ContactResult> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const message = input.message.trim();

  if (name.length < 2) {
    return {
      ok: false,
      mode: "preview",
      message: "Please enter your name.",
    };
  }

  if (!isValidEmail(email)) {
    return {
      ok: false,
      mode: "preview",
      message: "Please enter a valid email address.",
    };
  }

  if (message.length < 10) {
    return {
      ok: false,
      mode: "preview",
      message: "Please include a short message so we know how to help.",
    };
  }

  if (!contactConfigured()) {
    return {
      ok: false,
      mode: "preview",
      message:
        "We could not send your message right now. Please try again later or email hello@thegsphub.com.",
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.RESEND_FROM_EMAIL as string;
  const to = process.env.CONTACT_TO_EMAIL as string;
  const label = INQUIRY_LABELS[input.inquiryType];

  const sendResult = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `[The GSP Hub] ${label} inquiry from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Inquiry type: ${label}`,
      "",
      message,
    ].join("\n"),
    html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Inquiry type:</strong> ${escapeHtml(label)}</p>
<p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>`,
  });

  if (sendResult.error) {
    return {
      ok: false,
      mode: "live",
      message: "We could not send that message. Please try again shortly.",
    };
  }

  return {
    ok: true,
    mode: "live",
    message: "Thanks. Your inquiry is in, and we will reply by email.",
  };
}

export async function submitReaderReview(
  input: ReaderReviewInput,
): Promise<ContactResult> {
  if (input.honeypot.trim()) {
    return {
      ok: true,
      mode: "preview",
      message:
        "Thanks. Your reader review was received and will be reviewed before any publication.",
    };
  }

  const product = input.product.trim();
  const brand = input.brand.trim();
  const category = input.category.trim();
  const howLongUsed = input.howLongUsed.trim();
  const dogAge = input.dogAge.trim();
  const dogWeight = input.dogWeight.trim();
  const reviewText = input.reviewText.trim();
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();

  if (product.length < 2) {
    return {
      ok: false,
      mode: "preview",
      message: "Please enter the product name.",
    };
  }

  if (brand.length < 2) {
    return {
      ok: false,
      mode: "preview",
      message: "Please enter the brand.",
    };
  }

  if (!category) {
    return {
      ok: false,
      mode: "preview",
      message: "Please choose a category.",
    };
  }

  if (!howLongUsed || !dogAge || !dogWeight) {
    return {
      ok: false,
      mode: "preview",
      message: "Please include how long you used the product and your dog's age and weight.",
    };
  }

  if (reviewText.length < 20) {
    return {
      ok: false,
      mode: "preview",
      message: "Please write a short review of at least 20 characters.",
    };
  }

  if (!isValidEmail(email)) {
    return {
      ok: false,
      mode: "preview",
      message: "Please enter a valid email address.",
    };
  }

  if (!input.consent) {
    return {
      ok: false,
      mode: "preview",
      message:
        "Please confirm this is your honest experience and that you were not compensated.",
    };
  }

  if (!contactConfigured()) {
    return {
      ok: false,
      mode: "preview",
      message:
        "We could not send your review right now. Please try again later or email hello@thegsphub.com.",
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.RESEND_FROM_EMAIL as string;
  const to = process.env.CONTACT_TO_EMAIL as string;
  const displayName = name || "GSP reader";

  const sendResult = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `[The GSP Hub] Reader review: ${brand} ${product}`,
    text: [
      "Reader review submission (not auto-published)",
      `Name: ${displayName}`,
      `Email: ${email}`,
      `Product: ${product}`,
      `Brand: ${brand}`,
      `Category: ${category}`,
      `How long used: ${howLongUsed}`,
      `Dog age: ${dogAge}`,
      `Dog weight: ${dogWeight}`,
      "Consent: honest experience, no compensation",
      "",
      reviewText,
    ].join("\n"),
    html: `<p><strong>Reader review submission</strong> (not auto-published)</p>
<p><strong>Name:</strong> ${escapeHtml(displayName)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Product:</strong> ${escapeHtml(product)}</p>
<p><strong>Brand:</strong> ${escapeHtml(brand)}</p>
<p><strong>Category:</strong> ${escapeHtml(category)}</p>
<p><strong>How long used:</strong> ${escapeHtml(howLongUsed)}</p>
<p><strong>Dog age:</strong> ${escapeHtml(dogAge)}</p>
<p><strong>Dog weight:</strong> ${escapeHtml(dogWeight)}</p>
<p><strong>Consent:</strong> honest experience, no compensation</p>
<p>${escapeHtml(reviewText).replaceAll("\n", "<br />")}</p>`,
  });

  if (sendResult.error) {
    return {
      ok: false,
      mode: "live",
      message: "We could not send that review. Please try again shortly.",
    };
  }

  return {
    ok: true,
    mode: "live",
    message:
      "Thanks. Your reader review is in. We review submissions before anything is published.",
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
