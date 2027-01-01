import { HANDS_ON_REVIEWS_ENABLED } from "@/lib/hands-on-reviews";
import type { ReviewType } from "@/lib/types";

export function HowWeReviewed({ reviewType }: { reviewType: ReviewType }) {
  let copy =
    "We have not tested these products; this guide compares manufacturer specs, sizing guidance, and published sources.";

  if (reviewType === "hands-on") {
    copy = HANDS_ON_REVIEWS_ENABLED
      ? "Scott and Edward used this product and recorded fit on a deep-chested, lean GSP, durability, and how it held up. The notes below are from that use, not from manufacturer marketing."
      : "Hands-on testing by Scott and Edward is coming soon.";
  }

  if (reviewType === "reader") {
    copy =
      "This is a reader review. It describes one owner's reported experience and is published only after editorial review. It is not a hands-on test by Scott and Edward.";
  }

  return (
    <aside className="rounded-xl border border-stone-border bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
        How we reviewed this
      </p>
      <p className="mt-2 leading-7 text-ink">{copy}</p>
    </aside>
  );
}
