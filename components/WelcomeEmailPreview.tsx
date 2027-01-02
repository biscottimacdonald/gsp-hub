"use client";

import { useLocale } from "@/components/LocaleProvider";
import { renderWelcomeEmail } from "@/lib/emails/welcome";
import { getSiteUrl } from "@/lib/site";

export function WelcomeEmailPreview() {
  const { messages } = useLocale();
  const email = renderWelcomeEmail({
    siteUrl: getSiteUrl(),
  });

  return (
    <section className="rounded-xl border border-stone-border bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
        {messages.newsletter.welcomeEyebrow}
      </p>
      <h2 className="mt-2 font-display text-2xl text-forest">{email.subject}</h2>
      <p className="mt-2 text-sm text-muted">
        {messages.newsletter.welcomeNote} {messages.common.newsletterEnglishNote}
      </p>
      <div className="mt-4 overflow-hidden rounded-lg border border-stone-border">
        <iframe
          title={messages.newsletter.previewTitle}
          srcDoc={email.html}
          className="h-[640px] w-full bg-parchment"
        />
      </div>
      <details className="mt-4">
        <summary className="cursor-pointer text-sm font-semibold text-forest">
          {messages.newsletter.plainText}
        </summary>
        <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-md bg-stone p-4 text-xs leading-6 text-ink">
          {email.text}
        </pre>
      </details>
    </section>
  );
}
