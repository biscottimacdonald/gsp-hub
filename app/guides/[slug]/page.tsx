import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AudienceBadge } from "@/components/AudienceBadge";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { getGuide, getGuides } from "@/lib/content";
import { MERCH_ENABLED } from "@/lib/merch";
import { getSiteUrl } from "@/lib/site";

export async function generateStaticParams() {
  const guides = await getGuides();
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (!guide) return { title: "Guide" };
  return {
    title: guide.title,
    description: guide.description,
    openGraph: {
      title: `${guide.title} · The GSP Hub`,
      description: guide.description,
      type: "article",
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (!guide) notFound();

  const siteUrl = getSiteUrl();
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.date,
    dateModified: guide.updated ?? guide.date,
    author: { "@type": "Organization", name: "The GSP Hub" },
    publisher: { "@type": "Organization", name: "The GSP Hub" },
    mainEntityOfPage: `${siteUrl}/guides/${guide.slug}`,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <main>
      <JsonLd data={articleLd} />
      {guide.faq.length > 0 ? <JsonLd data={faqLd} /> : null}
      <Container className="py-12">
        <p className="text-sm text-muted">
          <Link href="/guides" className="hover:underline">
            Guides
          </Link>
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-rust">
            {guide.category}
          </p>
          <AudienceBadge audience={guide.audience} />
        </div>
        <h1 className="mt-2 max-w-3xl font-display text-4xl text-forest">
          {guide.title}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">{guide.description}</p>

        {guide.quickAnswer ? (
          <aside className="mt-6 max-w-3xl rounded-xl border border-stone-border bg-stone p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
              Quick Answer
            </p>
            <p className="mt-2 leading-7 text-ink">{guide.quickAnswer}</p>
          </aside>
        ) : null}

        <article
          className="prose-gsp mt-8 max-w-3xl"
          dangerouslySetInnerHTML={{ __html: guide.bodyHtml }}
        />

        {guide.faq.length > 0 ? (
          <section className="mt-10 max-w-3xl">
            <h2 className="font-display text-2xl text-forest">FAQ</h2>
            <div className="mt-4 space-y-4">
              {guide.faq.map((item) => (
                <div
                  key={item.question}
                  className="rounded-lg border border-stone-border bg-white p-4"
                >
                  <h3 className="font-semibold text-forest">{item.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {MERCH_ENABLED ? (
          <p className="mt-10 text-sm text-muted">
            Want a printable companion? Browse the{" "}
            <Link href="/merch#digital-products" className="text-forest underline">
              digital products
            </Link>
            .
          </p>
        ) : null}
      </Container>
    </main>
  );
}
