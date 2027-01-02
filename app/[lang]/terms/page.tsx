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
    path: "/terms",
    title: messages.terms.title,
    description: messages.terms.description,
    openGraphTitle: messages.terms.ogTitle,
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { locale, messages } = await resolveLocale(params);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.terms.title}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">{messages.terms.title}</h1>
        <LegalNotice locale={locale} messages={messages} englishPath="/terms" />
        <div lang="en">
          <p className="mt-3 text-sm text-muted">Effective January 1, 2027.</p>
          <div className="prose-gsp mt-6 max-w-3xl">
            <p>
              This is a basic terms notice for The GSP Hub. It is not a complete
              set of terms of use. The GSP Hub is operated and published by{" "}
              {PUBLISHER_LEGAL_NAME}, {POSTAL_ADDRESS}.
            </p>
            <p>
              The site is provided for general information for German Shorthaired
              Pointer owners and enthusiasts. Content may change over time.
              Directory listings and guides are general information. They are not
              professional veterinary advice or professional training advice.
            </p>
            <p>
              The site does not currently sell products or process payments.
            </p>
            <p>
              Some gear listings may include affiliate links. Those links are
              labeled. Other outbound links go to third-party sites and are
              provided for convenience. Those sites have their own practices.
            </p>
            <p>
              These terms are governed by the laws of the State of Florida.
            </p>
            <p>
              Questions about this notice can go to{" "}
              <a href={`mailto:${DEFAULT_REPLY_TO_EMAIL}`}>
                {DEFAULT_REPLY_TO_EMAIL}
              </a>
              . See also the <LocaleLink href="/privacy">privacy notice</LocaleLink>.
            </p>
            <p>
              A fuller terms page can replace this one later. Until then, treat
              this text as a simple notice, not legal advice.
            </p>
          </div>
        </div>
      </Container>
    </main>
  );
}
