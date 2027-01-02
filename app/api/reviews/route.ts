import { NextResponse } from "next/server";
import { submitReaderReview } from "@/lib/contact";
import { isReviewCategory } from "@/lib/review-meta";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        mode: "preview",
        message: "We could not read your submission. Please check the form and try again.",
      },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      {
        ok: false,
        mode: "preview",
        message: "We could not read your submission. Please check the form and try again.",
      },
      { status: 400 },
    );
  }

  const record = body as Record<string, unknown>;
  const category = typeof record.category === "string" ? record.category : "";
  if (category && !isReviewCategory(category)) {
    return NextResponse.json(
      {
        ok: false,
        mode: "preview",
        message: "Please choose a category from the list.",
      },
      { status: 400 },
    );
  }

  const result = await submitReaderReview({
    product: typeof record.product === "string" ? record.product : "",
    brand: typeof record.brand === "string" ? record.brand : "",
    category,
    howLongUsed: typeof record.howLongUsed === "string" ? record.howLongUsed : "",
    dogAge: typeof record.dogAge === "string" ? record.dogAge : "",
    dogWeight: typeof record.dogWeight === "string" ? record.dogWeight : "",
    reviewText: typeof record.reviewText === "string" ? record.reviewText : "",
    name: typeof record.name === "string" ? record.name : "",
    email: typeof record.email === "string" ? record.email : "",
    consent: record.consent === true,
    honeypot: typeof record.company === "string" ? record.company : "",
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
