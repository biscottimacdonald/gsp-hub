import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SponsorSlot } from "@/components/SponsorSlot";
import { WelcomeEmailPreview } from "@/components/WelcomeEmailPreview";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";
import { MERCH_ENABLED } from "@/lib/merch";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { locale, messages } = await resolveLocale(params);
  return localizedMetadata({
    locale,
    path: "/newsletter",
    title: messages.newsletter.title,
    description: messages.newsletter.description,
    openGraphTitle: messages.newsletter.ogTitle,
  });
}

export default async function NewsletterPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { messages } = await resolveLocale(params);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.newsletter.title}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.newsletter.heading}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          {MERCH_ENABLED ? messages.newsletter.intro : messages.newsletter.introNoMerch}
        </p>
        <p className="mt-2 text-sm text-muted">{messages.common.newsletterEnglishNote}</p>
        <div className="mt-8 max-w-xl rounded-xl border border-stone-border bg-white p-5">
          <NewsletterForm source="newsletter-page" />
        </div>
        <div className="mt-8">
          <SponsorSlot
            title={messages.newsletter.sponsorTitle}
            description={messages.newsletter.sponsorBody}
            cta={messages.newsletter.sponsorCta}
          />
        </div>
        <div className="mt-10">
          <WelcomeEmailPreview />
        </div>
      </Container>
    </main>
  );
}
