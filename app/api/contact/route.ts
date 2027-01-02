import { NextResponse } from "next/server";
import { isInquiryType, submitContactInquiry } from "@/lib/contact";
import { getMessages } from "@/lib/i18n/messages";
import { localeFromUnknown } from "@/lib/i18n/request-locale";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, mode: "preview", message: getMessages("en").contact.unreadable },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, mode: "preview", message: getMessages("en").contact.unreadable },
      { status: 400 },
    );
  }

  const record = body as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name : "";
  const email = typeof record.email === "string" ? record.email : "";
  const message = typeof record.message === "string" ? record.message : "";
  const inquiryTypeRaw =
    typeof record.inquiryType === "string" ? record.inquiryType : "general";
  const locale = localeFromUnknown(record.locale);
  const copy = getMessages(locale).contact;

  if (!isInquiryType(inquiryTypeRaw)) {
    return NextResponse.json(
      { ok: false, mode: "preview", message: copy.needType },
      { status: 400 },
    );
  }

  const result = await submitContactInquiry({
    name,
    email,
    inquiryType: inquiryTypeRaw,
    message,
    locale,
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
