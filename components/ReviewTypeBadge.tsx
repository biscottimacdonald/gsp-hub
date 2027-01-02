import { REVIEW_TYPE_LABELS } from "@/lib/review-meta";
import type { ReviewType } from "@/lib/types";

export function ReviewTypeBadge({ reviewType }: { reviewType: ReviewType }) {
  return (
    <span className="inline-flex rounded-full border border-stone-border bg-stone px-2.5 py-0.5 text-xs font-semibold text-forest">
      {REVIEW_TYPE_LABELS[reviewType]}
    </span>
  );
}
