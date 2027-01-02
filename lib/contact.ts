import { Resend } from "resend";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import type { ContactResult, InquiryType } from "@/lib/types";

export type ContactInput = {
  name: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  locale?: Locale;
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
  locale?: Locale;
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
  const locale = input.locale ?? DEFAULT_LOCALE;
  const copy = getMessages(locale).contact;

  if (name.length < 2) {
    return {
      ok: false,
      mode: "preview",
      message: copy.needName,
    };
  }

  if (!isValidEmail(email)) {
    return {
      ok: false,
      mode: "preview",
      message: copy.invalidEmail,
    };
  }

  if (message.length < 10) {
    return {
      ok: false,
      mode: "preview",
      message: copy.needMessage,
    };
  }

  if (!contactConfigured()) {
    return {
      ok: false,
      mode: "preview",
      message: copy.sendFail,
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
      `Locale: ${locale}`,
      "",
      message,
    ].join("\n"),
    html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Inquiry type:</strong> ${escapeHtml(label)}</p>
<p><strong>Locale:</strong> ${escapeHtml(locale)}</p>
<p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>`,
  });

  if (sendResult.error) {
    return {
      ok: false,
      mode: "live",
      message: copy.sendRetry,
    };
  }

  return {
    ok: true,
    mode: "live",
    message: copy.success,
  };
}

export async function submitReaderReview(
  input: ReaderReviewInput,
): Promise<ContactResult> {
  const locale = input.locale ?? DEFAULT_LOCALE;
  const copy = getMessages(locale).readerReview;

  if (input.honeypot.trim()) {
    return {
      ok: true,
      mode: "preview",
      message: copy.honeypot,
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
      message: copy.needProduct,
    };
  }

  if (brand.length < 2) {
    return {
      ok: false,
      mode: "preview",
      message: copy.needBrand,
    };
  }

  if (!category) {
    return {
      ok: false,
      mode: "preview",
      message: copy.needCategory,
    };
  }

  if (!howLongUsed || !dogAge || !dogWeight) {
    return {
      ok: false,
      mode: "preview",
      message: copy.needDetails,
    };
  }

  if (reviewText.length < 20) {
    return {
      ok: false,
      mode: "preview",
      message: copy.needReview,
    };
  }

  if (!isValidEmail(email)) {
    return {
      ok: false,
      mode: "preview",
      message: copy.invalidEmail,
    };
  }

  if (!input.consent) {
    return {
      ok: false,
      mode: "preview",
      message: copy.needConsent,
    };
  }

  if (!contactConfigured()) {
    return {
      ok: false,
      mode: "preview",
      message: copy.sendFail,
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
      `Locale: ${locale}`,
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
<p><strong>Locale:</strong> ${escapeHtml(locale)}</p>
<p><strong>Consent:</strong> honest experience, no compensation</p>
<p>${escapeHtml(reviewText).replaceAll("\n", "<br />")}</p>`,
  });

  if (sendResult.error) {
    return {
      ok: false,
      mode: "live",
      message: copy.sendRetry,
    };
  }

  return {
    ok: true,
    mode: "live",
    message: copy.success,
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
