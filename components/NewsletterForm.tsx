"use client";

import { FormEvent, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";

type NewsletterFormProps = {
  source: string;
  tags?: string[];
  productSlug?: string;
  submitLabel?: string;
  compact?: boolean;
};

type ApiResponse = {
  ok: boolean;
  mode: "live" | "preview";
  message: string;
};

export function NewsletterForm({
  source,
  tags = ["newsletter"],
  productSlug,
  submitLabel,
  compact = false,
}: NewsletterFormProps) {
  const { locale, messages } = useLocale();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<ApiResponse | null>(null);
  const [pending, setPending] = useState(false);
  const label = submitLabel ?? messages.newsletter.join;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, tags, source, productSlug, locale }),
      });
      const data = (await response.json()) as ApiResponse;
      setStatus(data);
      if (data.ok) setEmail("");
    } catch {
      setStatus({
        ok: false,
        mode: "preview",
        message: messages.common.somethingWrong,
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className={`flex ${compact ? "flex-col gap-2 sm:flex-row" : "flex-col gap-3 sm:flex-row"}`}>
        <label className="sr-only" htmlFor={`email-${source}`}>
          {messages.newsletter.emailAddress}
        </label>
        <input
          id={`email-${source}`}
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={messages.newsletter.placeholder}
          className="min-w-0 flex-1 rounded-md border border-stone-border bg-white px-3 py-2 text-ink outline-none ring-forest focus:ring-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-rust px-4 py-2 text-sm font-semibold text-white hover:bg-forest disabled:opacity-60"
        >
          {pending ? messages.common.sending : label}
        </button>
      </div>
      {status ? (
        <p
          className={`mt-2 text-sm ${status.ok ? "text-forest" : "text-rust"}`}
          role="status"
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
