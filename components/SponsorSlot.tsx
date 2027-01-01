import Link from "next/link";

type SponsorSlotProps = {
  title?: string;
  description?: string;
  cta?: string;
};

export function SponsorSlot({
  title = "Partner with The GSP Hub",
  description = "We welcome sponsorship inquiries from brands and clubs that serve GSP owners well. Sponsorship never buys a directory ranking.",
  cta = "Ask about sponsorship",
}: SponsorSlotProps) {
  return (
    <aside className="rounded-xl border border-dashed border-stone-border bg-stone px-5 py-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
        Sponsorships
      </p>
      <h2 className="mt-2 font-display text-2xl text-forest">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{description}</p>
      <Link
        href="/contact#sponsor"
        className="mt-4 inline-flex rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment hover:bg-forest-mid"
      >
        {cta}
      </Link>
    </aside>
  );
}
