import { NextResponse } from "next/server";
import { hasGuideTranslation } from "@/lib/content";
import { isLocale } from "@/lib/i18n/config";
import { hasReviewTranslation } from "@/lib/reviews";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const kind = url.searchParams.get("kind");
  const slug = url.searchParams.get("slug") ?? "";
  const locale = url.searchParams.get("locale") ?? "";

  if (!slug || !isLocale(locale) || (kind !== "guide" && kind !== "review")) {
    return NextResponse.json({ available: false }, { status: 400 });
  }

  const available =
    kind === "guide"
      ? await hasGuideTranslation(slug, locale)
      : await hasReviewTranslation(slug, locale);

  return NextResponse.json({ available });
}
