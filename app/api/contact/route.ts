import { NextResponse } from "next/server";
import { isInquiryType, submitContactInquiry } from "@/lib/contact";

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
  const name = typeof record.name === "string" ? record.name : "";
  const email = typeof record.email === "string" ? record.email : "";
  const message = typeof record.message === "string" ? record.message : "";
  const inquiryTypeRaw =
    typeof record.inquiryType === "string" ? record.inquiryType : "general";

  if (!isInquiryType(inquiryTypeRaw)) {
    return NextResponse.json(
      { ok: false, mode: "preview", message: "Please choose an inquiry type from the list." },
      { status: 400 },
    );
  }

  const result = await submitContactInquiry({
    name,
    email,
    inquiryType: inquiryTypeRaw,
    message,
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
