import { Resend } from "resend";
import type { ContactResult, InquiryType } from "@/lib/types";

export type ContactInput = {
  name: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
};

const INQUIRY_LABELS: Record<InquiryType, string> = {
  sponsor: "Sponsor Slot",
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
      ok: true,
      mode: "preview",
      message:
        "Preview mode: your inquiry was accepted locally. Connect RESEND_API_KEY, RESEND_FROM_EMAIL, and CONTACT_TO_EMAIL to deliver messages for real.",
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

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
