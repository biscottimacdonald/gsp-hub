"use client";

import { FormEvent, useState } from "react";
import { REVIEW_CATEGORIES } from "@/lib/review-meta";

type ApiResponse = {
  ok: boolean;
  mode: "live" | "preview";
  message: string;
};

export function ReaderReviewForm() {
  const [status, setStatus] = useState<ApiResponse | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: String(data.get("product") ?? ""),
          brand: String(data.get("brand") ?? ""),
          category: String(data.get("category") ?? ""),
          howLongUsed: String(data.get("howLongUsed") ?? ""),
          dogAge: String(data.get("dogAge") ?? ""),
          dogWeight: String(data.get("dogWeight") ?? ""),
          reviewText: String(data.get("reviewText") ?? ""),
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          consent: data.get("consent") === "on",
          company: String(data.get("company") ?? ""),
        }),
      });
      const result = (await response.json()) as ApiResponse;
      setStatus(result);
      if (result.ok) form.reset();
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
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="block text-sm">
        Product
        <input
          name="product"
          required
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        Brand
        <input
          name="brand"
          required
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        Category
        <select
          name="category"
          required
          defaultValue=""
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        >
          <option value="" disabled>
            Choose a category
          </option>
          {REVIEW_CATEGORIES.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        How long used
        <input
          name="howLongUsed"
          required
          placeholder="For example, 3 months"
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          Dog age
          <input
            name="dogAge"
            required
            placeholder="For example, 4 years"
            className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          Dog weight
          <input
            name="dogWeight"
            required
            placeholder="For example, 58 lb"
            className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
          />
        </label>
      </div>
      <label className="block text-sm">
        Your review
        <textarea
          name="reviewText"
          required
          rows={6}
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        Name (optional)
        <input
          name="name"
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        Email
        <input
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <label className="flex items-start gap-2 text-sm leading-6 text-muted">
        <input name="consent" type="checkbox" required className="mt-1" />
        <span>
          This is my honest experience. I was not compensated for this review.
          I understand it will not be published unless The GSP Hub approves it.
        </span>
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment disabled:opacity-60"
      >
        {pending ? "Sending..." : "Submit a reader review"}
      </button>
      {status ? (
        <p
          className={`text-sm ${status.ok ? "text-forest" : "text-rust"}`}
          role="status"
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
