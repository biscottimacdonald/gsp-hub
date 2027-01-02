import { NextResponse } from "next/server";
import { submitReaderReview } from "@/lib/contact";
import { getMessages } from "@/lib/i18n/messages";
import { localeFromUnknown } from "@/lib/i18n/request-locale";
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
        message: getMessages("en").readerReview.unreadable,
      },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      {
        ok: false,
        mode: "preview",
        message: getMessages("en").readerReview.unreadable,
      },
      { status: 400 },
    );
  }

  const record = body as Record<string, unknown>;
  const locale = localeFromUnknown(record.locale);
  const copy = getMessages(locale).readerReview;
  const category = typeof record.category === "string" ? record.category : "";
  if (category && !isReviewCategory(category)) {
    return NextResponse.json(
      {
        ok: false,
        mode: "preview",
        message: copy.needCategoryList,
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
    locale,
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
