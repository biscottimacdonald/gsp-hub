import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getMessages, type Messages } from "@/lib/i18n/messages";

export async function resolveLocale(
  params: Promise<{ lang: string }>,
): Promise<{ locale: Locale; messages: Messages }> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { locale: lang, messages: getMessages(lang) };
}
