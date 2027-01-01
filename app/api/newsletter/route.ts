import { NextResponse } from "next/server";
import { subscribeToNewsletter } from "@/lib/newsletter";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, mode: "preview", message: "We could not read your submission. Please check the form and try again." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, mode: "preview", message: "We could not read your submission. Please check the form and try again." },
      { status: 400 },
    );
  }

  const record = body as Record<string, unknown>;
  const email = typeof record.email === "string" ? record.email : "";
  const source = typeof record.source === "string" ? record.source : undefined;
  const productSlug =
    typeof record.productSlug === "string" ? record.productSlug : undefined;
  const tags = Array.isArray(record.tags)
    ? record.tags.filter((tag): tag is string => typeof tag === "string")
    : ["newsletter"];

  const result = await subscribeToNewsletter({
    email,
    source,
    productSlug,
    tags,
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
