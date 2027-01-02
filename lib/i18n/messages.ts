import de from "@/messages/de.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import fr from "@/messages/fr.json";
import it from "@/messages/it.json";
import type { Locale } from "@/lib/i18n/config";

export type Messages = typeof en;

const dictionaries: Record<Locale, Messages> = {
  en,
  de,
  fr,
  es,
  it,
};

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}

export { interpolate } from "@/lib/i18n/interpolate";
