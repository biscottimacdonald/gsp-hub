import type { Review } from "@/lib/types";

export function ReviewDisclosure({ review }: { review: Review }) {
  const notes = [
    review.affiliateLinks
      ? "This page includes affiliate links. If you buy through those links, The GSP Hub may earn a commission at no extra cost to you."
      : "This page does not use affiliate links.",
    review.freeSample
      ? "A free sample was provided for this review."
      : "No free sample was provided for this review.",
    review.sponsored
      ? `This page is sponsored${review.sponsorName ? ` by ${review.sponsorName}` : ""}. Sponsorship does not buy a rating or a ranking.`
      : "This page is not sponsored.",
  ];

  return (
    <aside className="rounded-xl border border-stone-border bg-stone p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
        Disclosure
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-6 text-muted">
        Affiliate relationships, free samples, and sponsorships never buy a
        rating, a ranking, or a place on this page.
      </p>
    </aside>
  );
}
