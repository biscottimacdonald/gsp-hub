import type { Messages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/config";

export function LegalNotice({
  locale,
  messages,
  englishPath,
}: {
  locale: Locale;
  messages: Messages;
  englishPath: string;
}) {
  if (locale === "en") return null;

  return (
    <aside className="mt-6 max-w-3xl rounded-xl border border-stone-border bg-stone p-4 text-sm leading-6 text-muted">
      <p>{messages.common.legalEnglishGoverns}</p>
      <p className="mt-2">
        <a href={englishPath} className="font-semibold text-forest underline">
          {messages.common.readEnglishVersion}
        </a>
      </p>
    </aside>
  );
}

export function OriginalLanguageNote({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  if (locale === "en") return null;
  return (
    <p className="mt-4 max-w-3xl text-sm text-muted">
      {messages.common.englishOriginal}
    </p>
  );
}

export function DirectoryUsNote({ messages }: { messages: Messages }) {
  return (
    <p className="mt-4 max-w-3xl rounded-lg border border-stone-border bg-stone px-4 py-3 text-sm text-muted">
      {messages.common.directoryUsNote}
    </p>
  );
}

export function EnglishContentLang({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div lang="en">{children}</div>;
}
