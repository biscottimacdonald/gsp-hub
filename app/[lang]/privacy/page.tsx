import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { LegalNotice } from "@/components/LegalNotice";
import { LocaleLink } from "@/components/LocaleLink";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";
import {
  DEFAULT_REPLY_TO_EMAIL,
  POSTAL_ADDRESS,
  PUBLISHER_LEGAL_NAME,
} from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { locale, messages } = await resolveLocale(params);
  return localizedMetadata({
    locale,
    path: "/privacy",
    title: messages.privacy.title,
    description: messages.privacy.description,
    openGraphTitle: messages.privacy.ogTitle,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { locale, messages } = await resolveLocale(params);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.privacy.title}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">{messages.privacy.title}</h1>
        <LegalNotice locale={locale} messages={messages} englishPath="/privacy" />
        <div lang="en">
          <p className="mt-3 text-sm text-muted">Effective January 1, 2027.</p>
          <div className="prose-gsp mt-6 max-w-3xl">
            <p>
              This is a basic privacy notice for The GSP Hub. It is not a complete
              privacy policy. The GSP Hub is operated and published by{" "}
              {PUBLISHER_LEGAL_NAME}, {POSTAL_ADDRESS}.
            </p>
            <p>
              If you join the newsletter, we store the email address you submit
              with Resend so we can send field notes. Every newsletter email
              includes an unsubscribe link, and you can also use the{" "}
              <LocaleLink href="/unsubscribe">unsubscribe page</LocaleLink>.
            </p>
            <p>
              If you use the contact form, we receive the name, email address,
              inquiry type, and message you submit. If you submit a community
              post, we receive the name or handle, email address, platform, post
              URL, and any short note you include. Those submissions are sent by
              email through Resend so we can reply or review them. We do not sell
              newsletter signups or form submissions.
            </p>
            <p>
              If you submit a reader review, we receive the product, brand,
              category, how long you used it, your dog&apos;s age and weight, the
              review text, your email address, and your name if you choose to
              include one. That submission is sent by email through Resend so the
              editors can review it. Reader reviews are not published without
              approval. If a review is published and you provided a name, that
              name may be shown with the review. Email addresses are not
              published.
            </p>
            <p>
              The site uses Vercel Analytics to understand aggregate traffic. The
              Analytics client used on this site does not set cookies. The site is
              hosted on Vercel.
            </p>
            <p>
              Some pages link to other websites. If you choose to load a community
              post, the page may load content from Instagram, TikTok, X, or
              Facebook. Those sites have their own practices.
            </p>
            <p>
              Questions about this notice can go to{" "}
              <a href={`mailto:${DEFAULT_REPLY_TO_EMAIL}`}>
                {DEFAULT_REPLY_TO_EMAIL}
              </a>
              .
            </p>
            <p>
              A fuller policy can replace this page later. Until then, treat this
              text as a simple description of current practice, not legal advice.
            </p>
          </div>
        </div>
      </Container>
    </main>
  );
}
