import {
  PUBLIC_SITE_URL,
  getPublisherFooterLine,
} from "@/lib/site";

export type EmailFooterInput = {
  unsubscribeUrl: string;
  siteUrl?: string;
};

const FOREST = "#1F3A2E";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Shared CAN-SPAM footer for the welcome email and any in-repo newsletter HTML.
 * Broadcasts sent from the Resend dashboard should use {{{RESEND_UNSUBSCRIBE_URL}}}
 * as the unsubscribe href instead of a per-recipient signed link.
 */
export function renderEmailFooter(input: EmailFooterInput): {
  html: string;
  text: string;
} {
  const publisherLine = getPublisherFooterLine();
  const siteUrl = (input.siteUrl ?? PUBLIC_SITE_URL).replace(/\/$/, "");
  const unsubscribeUrl = input.unsubscribeUrl;

  const text = [
    publisherLine,
    `Unsubscribe: ${unsubscribeUrl}`,
    siteUrl,
  ].join("\n");

  const html = `<p style="margin:0 0 8px;">${escapeHtml(publisherLine)}</p>
<p style="margin:0 0 8px;"><a href="${escapeHtml(unsubscribeUrl)}" style="color:${FOREST};">Unsubscribe</a></p>
<p style="margin:0;"><a href="${escapeHtml(siteUrl)}" style="color:${FOREST};">${escapeHtml(siteUrl)}</a></p>`;

  return { html, text };
}
