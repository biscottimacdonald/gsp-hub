import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { locale, messages } = await resolveLocale(params);
  return localizedMetadata({
    locale,
    path: "/contact",
    title: messages.contact.title,
    description: messages.contact.description,
    openGraphTitle: messages.contact.ogTitle,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { messages } = await resolveLocale(params);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.contact.title}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.contact.heading}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          {messages.contact.intro}
        </p>

        <section
          id="sponsor"
          className="mt-8 scroll-mt-24 rounded-xl border border-stone-border bg-stone p-5"
        >
          <h2 className="font-display text-2xl text-forest">{messages.contact.sponsorTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            {messages.contact.sponsorBody}
          </p>
        </section>

        <div className="mt-8 max-w-xl rounded-xl border border-stone-border bg-white p-5">
          <ContactForm />
        </div>
      </Container>
    </main>
  );
}
