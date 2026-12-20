"use client";

import { FormEvent, useState } from "react";
import {
  COMMUNITY_PLATFORMS,
  PLATFORM_LABELS,
  isCommunityPlatform,
  type CommunityPlatform,
} from "@/lib/community";

type ApiResponse = {
  ok: boolean;
  mode: "live" | "preview";
  message: string;
};

function isHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function CommunitySubmitForm() {
  const [platform, setPlatform] = useState<CommunityPlatform>("instagram");
  const [status, setStatus] = useState<ApiResponse | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const postUrl = String(data.get("postUrl") ?? "").trim();
    const note = String(data.get("note") ?? "").trim();

    if (name.length < 2) {
      setStatus({
        ok: false,
        mode: "preview",
        message: "Please enter your name or handle.",
      });
      return;
    }

    if (!isHttpUrl(postUrl)) {
      setStatus({
        ok: false,
        mode: "preview",
        message: "Please paste a public Instagram, TikTok, X, or Facebook URL.",
      });
      return;
    }

    setPending(true);
    setStatus(null);

    const platformLabel = PLATFORM_LABELS[platform];
    const message = [
      "Community post submission",
      `Platform: ${platformLabel}`,
      `Post URL: ${postUrl}`,
      note ? `Note: ${note}` : "Note: (none)",
    ].join("\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          inquiryType: "general",
          message,
        }),
      });
      const result = (await response.json()) as ApiResponse;
      setStatus(
        result.ok
          ? {
              ...result,
              message:
                result.mode === "preview"
                  ? "Preview mode: your GSP post was accepted locally. Connect the contact email settings to deliver submissions for real."
                  : "Thanks. Your GSP post is in, and we will review it for From the Field.",
            }
          : result,
      );
      if (result.ok) {
        form.reset();
        setPlatform("instagram");
      }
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
      <label className="block text-sm">
        Name / Handle
        <input
          name="name"
          required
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
      <label className="block text-sm">
        Platform
        <select
          value={platform}
          onChange={(event) => {
            const value = event.target.value;
            if (isCommunityPlatform(value)) setPlatform(value);
          }}
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        >
          {COMMUNITY_PLATFORMS.map((item) => (
            <option key={item} value={item}>
              {PLATFORM_LABELS[item]}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        Post URL
        <input
          name="postUrl"
          type="url"
          required
          placeholder="https://"
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        Short note
        <textarea
          name="note"
          rows={3}
          className="mt-1 w-full rounded-md border border-stone-border bg-white px-3 py-2"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment disabled:opacity-60"
      >
        {pending ? "Sending..." : "Submit a GSP post"}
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
