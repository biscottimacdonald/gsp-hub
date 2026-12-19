"use client";

import { FormEvent, useState } from "react";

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
  submitLabel = "Join the list",
  compact = false,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<ApiResponse | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, tags, source, productSlug }),
      });
      const data = (await response.json()) as ApiResponse;
      setStatus(data);
      if (data.ok) setEmail("");
    } catch {
      setStatus({
        ok: false,
        mode: "preview",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className={`flex ${compact ? "flex-col gap-2 sm:flex-row" : "flex-col gap-3 sm:flex-row"}`}>
        <label className="sr-only" htmlFor={`email-${source}`}>
          Email address
        </label>
        <input
          id={`email-${source}`}
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-md border border-stone-border bg-white px-3 py-2 text-ink outline-none ring-forest focus:ring-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-rust px-4 py-2 text-sm font-semibold text-white hover:bg-forest disabled:opacity-60"
        >
          {pending ? "Sending..." : submitLabel}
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
