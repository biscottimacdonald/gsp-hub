import { Container } from "@/components/Container";
import { LocaleLink } from "@/components/LocaleLink";
import { getDictionary } from "@/lib/i18n/get-locale";

export default async function NotFound() {
  const messages = await getDictionary();

  return (
    <Container className="py-20">
      <h1 className="font-display text-4xl text-forest">{messages.notFound.title}</h1>
      <p className="mt-3 max-w-xl text-muted">
        {messages.notFound.body}
      </p>
      <div className="mt-6 flex gap-3">
        <LocaleLink
          href="/directory"
          className="rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment"
        >
          {messages.notFound.directory}
        </LocaleLink>
        <LocaleLink
          href="/guides"
          className="rounded-md border border-stone-border px-4 py-2 text-sm font-semibold text-forest"
        >
          {messages.notFound.guides}
        </LocaleLink>
      </div>
    </Container>
  );
}
