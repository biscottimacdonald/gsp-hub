"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import { useLocale } from "@/components/LocaleProvider";
import type { InquiryType } from "@/lib/types";

type ApiResponse = {
  ok: boolean;
  mode: "live" | "preview";
  message: string;
};

function subscribeToHash(onStoreChange: () => void) {
  window.addEventListener("hashchange", onStoreChange);
  return () => window.removeEventListener("hashchange", onStoreChange);
}

function getHashInquiry(): InquiryType {
  return window.location.hash === "#sponsor" ? "sponsor" : "general";
}

export function ContactForm() {
  const { locale, messages } = useLocale();
  const hashInquiry = useSyncExternalStore(
    subscribeToHash,
    getHashInquiry,
    () => "general" as const,
  );
  const [inquiryOverride, setInquiryOverride] = useState<InquiryType | null>(
    null,
  );
  const inquiryType = inquiryOverride ?? hashInquiry;
  const [status, setStatus] = useState<ApiResponse | null>(null);
  const [pending, setPending] = useState(false);
  const options: { value: InquiryType; label: string }[] = [
    { value: "sponsor", label: messages.contact.types.sponsor },
    { value: "directory", label: messages.contact.types.directory },
    { value: "merch", label: messages.contact.types.merch },
    { value: "general", label: messages.contact.types.general },
  ];

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          inquiryType,
          message: String(data.get("message") ?? ""),
          locale,
        }),
      });
      const result = (await response.json()) as ApiResponse;
      setStatus(result);
      if (result.ok) form.reset();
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
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-sm">
        {messages.common.name}
        <input
          name="name"
          required
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        {messages.common.email}
        <input
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        {messages.contact.inquiryType}
        <select
          value={inquiryType}
          onChange={(event) =>
            setInquiryOverride(event.target.value as InquiryType)
          }
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        {messages.contact.message}
        <textarea
          name="message"
          required
          rows={6}
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment disabled:opacity-60"
      >
        {pending ? messages.common.sending : messages.contact.send}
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
