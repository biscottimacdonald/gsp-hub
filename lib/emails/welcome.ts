import { renderEmailFooter } from "@/lib/emails/footer";
import { MERCH_ENABLED } from "@/lib/merch";
import { PUBLIC_SITE_URL } from "@/lib/site";
import { getUnsubscribePageUrl } from "@/lib/unsubscribe";

export type WelcomeEmailInput = {
  email?: string;
  siteUrl?: string;
};

export type RenderedEmail = {
  subject: string;
  html: string;
  text: string;
};

const FOREST = "#1F3A2E";
const CREAM = "#F7F4EE";
const STONE = "#EAE4D7";
const RUST = "#B55A2D";
const INK = "#1C2420";
const MUTED = "#4F5A53";

export function renderWelcomeEmail(
  input: WelcomeEmailInput = {},
): RenderedEmail {
  const siteUrl = (input.siteUrl ?? PUBLIC_SITE_URL).replace(/\/$/, "");
  const greetingName = input.email ? input.email.split("@")[0] : "there";
  const unsubscribeUrl =
    (input.email ? getUnsubscribePageUrl(input.email, siteUrl) : null) ??
    `${siteUrl}/unsubscribe`;
  const footer = renderEmailFooter({
    unsubscribeUrl,
    siteUrl: PUBLIC_SITE_URL,
  });

  const subject = "Welcome to The GSP Hub — field notes for versatile dogs";

  const text = [
    `Hi ${greetingName},`,
    "",
    "Welcome to The GSP Hub. This is a practical home base for German Shorthaired Pointer owners and enthusiasts.",
    "",
    "Here is what you can expect:",
    "- Training notes that respect a GSP's need for work, not just miles.",
    "- Health reminders, including bloat/GDV awareness, joint care, and ear care.",
    "- Directory updates for breeders, rescues, trainers, clubs, and events.",
    "- Honest gear notes, with affiliate links labeled when they appear.",
    "",
    `Start with the guides: ${siteUrl}/guides`,
    `Browse the directory: ${siteUrl}/directory`,
    ...(MERCH_ENABLED
      ? [`See merch and digital products: ${siteUrl}/merch`]
      : []),
    "",
    "If you ever want a listing corrected, a resource added, or a sponsorship conversation, reply or use the contact form.",
    "",
    "Glad you are here.",
    "The GSP Hub",
    "",
    `You are receiving this because you asked for updates from The GSP Hub. You can unsubscribe at any time: ${unsubscribeUrl}`,
    "",
    footer.text,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background:${CREAM};color:${INK};font-family:Georgia,'Times New Roman',serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${CREAM};padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border:1px solid ${STONE};">
            <tr>
              <td style="background:${FOREST};padding:28px 32px;">
                <p style="margin:0;color:${CREAM};font-family:Arial,Helvetica,sans-serif;letter-spacing:0.16em;font-size:12px;text-transform:uppercase;">The GSP Hub</p>
                <h1 style="margin:10px 0 0;color:${CREAM};font-size:28px;line-height:1.25;font-weight:normal;">Welcome to the field notes.</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:${INK};">
                <p style="margin:0 0 16px;">Hi ${escapeHtml(greetingName)},</p>
                <p style="margin:0 0 16px;">Thanks for joining The GSP Hub. This list is for people who live with German Shorthaired Pointers: the training, the health questions, the weekend miles, and the quiet work of raising a steady dog.</p>
                <p style="margin:0 0 16px;">You can expect practical notes, not hype:</p>
                <ul style="margin:0 0 20px;padding-left:20px;color:${INK};">
                  <li style="margin-bottom:8px;">Training that pairs physical work with scent, steadiness, and manners.</li>
                  <li style="margin-bottom:8px;">Health reminders, including bloat/GDV awareness, joints, ears, and seasonal field safety.</li>
                  <li style="margin-bottom:8px;">Directory updates for breeders, rescues, trainers, clubs, and events.</li>
                  <li>Gear notes with affiliate links labeled whenever they appear.</li>
                </ul>
                <p style="margin:0 0 24px;">
                  <a href="${siteUrl}/guides" style="display:inline-block;background:${RUST};color:#ffffff;text-decoration:none;padding:12px 18px;font-family:Arial,Helvetica,sans-serif;font-size:14px;">Read the starter guides</a>
                </p>
                <p style="margin:0 0 8px;"><a href="${siteUrl}/directory" style="color:${FOREST};">Browse the directory</a></p>
                ${
                  MERCH_ENABLED
                    ? `<p style="margin:0 0 24px;"><a href="${siteUrl}/merch" style="color:${FOREST};">See merch and digital products</a></p>`
                    : ""
                }
                <p style="margin:0;color:${MUTED};font-size:14px;">If a listing needs a correction, or you want to talk about sponsorship, use the contact form on the site. We would rather be accurate than fast.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;background:${STONE};font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:${MUTED};">
                <p style="margin:0 0 12px;">You asked for updates from The GSP Hub. <a href="${escapeHtml(unsubscribeUrl)}" style="color:${FOREST};">You can unsubscribe at any time</a>. The GSP Hub is an independent resource and is not affiliated with the AKC, GSPCA, or NAVHDA.</p>
                ${footer.html}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
