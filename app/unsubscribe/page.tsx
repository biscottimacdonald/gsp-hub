import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { processUnsubscribeRequest } from "@/lib/unsubscribe";

export const metadata: Metadata = {
  title: "Unsubscribe",
  description: "Unsubscribe from The GSP Hub field notes.",
  robots: {
    index: false,
    follow: false,
  },
};

function firstValue(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

async function UnsubscribeResult({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const email = firstValue(params.email);
  const token = firstValue(params.token);

  if (!email && !token) {
    return (
      <UnsubscribeCard
        title="Unsubscribe from field notes"
        body="Open the unsubscribe link from a GSP Hub email. That link includes a signed token so we can remove the right address."
      />
    );
  }

  const result = await processUnsubscribeRequest({ email, token });

  return (
    <UnsubscribeCard
      title={result.ok ? "You are unsubscribed" : "This link did not work"}
      body={result.message}
      tone={result.ok ? "success" : "error"}
    />
  );
}

function UnsubscribeCard({
  title,
  body,
  tone = "neutral",
}: {
  title: string;
  body: string;
  tone?: "success" | "error" | "neutral";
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
        <Link
          href="/"
          className="rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment"
        >
          Back to The GSP Hub
        </Link>
        <Link
          href="/newsletter"
          className="rounded-md border border-stone-border px-4 py-2 text-sm font-semibold text-forest"
        >
          Newsletter
        </Link>
      </div>
    </div>
  );
}

export default function UnsubscribePage({
  searchParams,
}: PageProps<"/unsubscribe">) {
  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Newsletter
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          Email preferences
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          Use this page to leave The GSP Hub field notes. A valid link from one
          of our emails unsubscribes that address right away.
        </p>
        <Suspense
          fallback={
            <div className="mt-8 max-w-xl rounded-xl border border-stone-border bg-white p-5 text-muted">
              Checking that unsubscribe link…
            </div>
          }
        >
          <UnsubscribeResult searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  );
}
