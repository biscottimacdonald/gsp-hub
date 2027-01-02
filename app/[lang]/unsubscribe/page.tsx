import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { LocaleLink } from "@/components/LocaleLink";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { resolveLocale } from "@/lib/i18n/page";
import { getMessages } from "@/lib/i18n/messages";
import { isLocale } from "@/lib/i18n/config";
import { processUnsubscribeRequest } from "@/lib/unsubscribe";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { locale, messages } = await resolveLocale(params);
  return localizedMetadata({
    locale,
    path: "/unsubscribe",
    title: messages.unsubscribe.title,
    description: messages.unsubscribe.description,
    robots: {
      index: false,
      follow: false,
    },
  });
}

function firstValue(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

async function UnsubscribeResult({
  lang,
  searchParams,
}: {
  lang: string;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const messages = getMessages(isLocale(lang) ? lang : "en");
  const params = await searchParams;
  const email = firstValue(params.email);
  const token = firstValue(params.token);

  if (!email && !token) {
    return (
      <UnsubscribeCard
        title={messages.unsubscribe.openTitle}
        body={messages.unsubscribe.openBody}
        backLabel={messages.unsubscribe.back}
        newsletterLabel={messages.nav.newsletter}
      />
    );
  }

  const result = await processUnsubscribeRequest({ email, token });
  const body = result.ok
    ? messages.unsubscribe.success
    : result.message.includes("invalid") || result.message.includes("incomplete")
      ? messages.unsubscribe.invalid
      : result.mode === "preview"
        ? messages.unsubscribe.previewFail
        : messages.unsubscribe.updateFail;

  return (
    <UnsubscribeCard
      title={result.ok ? messages.unsubscribe.successTitle : messages.unsubscribe.errorTitle}
      body={result.ok ? messages.unsubscribe.success : body}
      tone={result.ok ? "success" : "error"}
      backLabel={messages.unsubscribe.back}
      newsletterLabel={messages.nav.newsletter}
    />
  );
}

function UnsubscribeCard({
  title,
  body,
  tone = "neutral",
  backLabel,
  newsletterLabel,
}: {
  title: string;
  body: string;
  tone?: "success" | "error" | "neutral";
  backLabel: string;
  newsletterLabel: string;
}) {
  return (
    <div className="mt-8 max-w-xl rounded-xl border border-stone-border bg-white p-5">
      <h2
        className={`font-display text-2xl ${
          tone === "error" ? "text-rust" : "text-forest"
        }`}
      >
        {title}
      </h2>
      <p className="mt-3 text-muted">{body}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <LocaleLink
          href="/"
          className="rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment"
        >
          {backLabel}
        </LocaleLink>
        <LocaleLink
          href="/newsletter"
          className="rounded-md border border-stone-border px-4 py-2 text-sm font-semibold text-forest"
        >
          {newsletterLabel}
        </LocaleLink>
      </div>
    </div>
  );
}

export default async function UnsubscribePage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { lang } = await params;
  const { messages } = await resolveLocale(params);

  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          {messages.newsletter.title}
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          {messages.unsubscribe.heading}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          {messages.unsubscribe.intro}
        </p>
        <Suspense
          fallback={
            <div className="mt-8 max-w-xl rounded-xl border border-stone-border bg-white p-5 text-muted">
              {messages.unsubscribe.checking}
            </div>
          }
        >
          <UnsubscribeResult lang={lang} searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  );
}
