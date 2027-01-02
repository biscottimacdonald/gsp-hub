import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { LocaleLink } from "@/components/LocaleLink";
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
    path: "/about",
    title: messages.about.title,
    description: messages.about.description,
    openGraphTitle: messages.about.ogTitle,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { messages } = await resolveLocale(params);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.about.title}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.about.heading}
        </h1>
        <div className="prose-gsp mt-6 max-w-3xl">
          <h2>{messages.about.mission}</h2>
          <p>{messages.about.missionBody}</p>
          <h2>{messages.about.why}</h2>
          <p>{messages.about.whyBody}</p>
          <h2>{messages.about.standards}</h2>
          <ul>
            <li>{messages.about.standard1}</li>
            <li>{messages.about.standard2}</li>
            <li>{messages.about.standard3}</li>
            <li>{messages.about.standard4}</li>
          </ul>
          <h2>{messages.about.affiliate}</h2>
          <p>
            {messages.about.affiliateBefore}{" "}
            <LocaleLink href="/contact#sponsor">{messages.about.contactForm}</LocaleLink>.
          </p>
          <p>{messages.about.independent}</p>
        </div>
      </Container>
    </main>
  );
}
