"use client";

import Link from "next/link";
import { useState } from "react";
import { AudienceBadge } from "@/components/AudienceBadge";
import { ReviewTypeBadge } from "@/components/ReviewTypeBadge";
import {
  AUDIENCE_FILTERS,
  matchesAudience,
  type AudienceFilter,
} from "@/lib/audience";
import {
  REVIEW_CATEGORIES,
  REVIEW_TYPE_LABELS,
  getVisibleReviewTypes,
} from "@/lib/review-meta";
import type { Review, ReviewCategorySlug, ReviewType } from "@/lib/types";

type ReviewCard = Pick<
  Review,
  "slug" | "title" | "description" | "category" | "reviewType" | "audience" | "updated"
>;

export function ReviewExplorer({ reviews }: { reviews: ReviewCard[] }) {
  const [category, setCategory] = useState<ReviewCategorySlug | "all">("all");
  const [reviewType, setReviewType] = useState<ReviewType | "all">("all");
  const [audience, setAudience] = useState<AudienceFilter>("all");
  const visibleTypes = getVisibleReviewTypes();

  const filtered = reviews.filter((review) => {
    if (category !== "all" && review.category !== category) return false;
    if (reviewType !== "all" && review.reviewType !== reviewType) return false;
    if (!matchesAudience(review.audience, audience)) return false;
    return true;
  });

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Review categories">
        <FilterChip
          active={category === "all"}
          onClick={() => setCategory("all")}
          label="All categories"
        />
        {REVIEW_CATEGORIES.map((item) => (
          <FilterChip
            key={item.slug}
            active={category === item.slug}
            onClick={() => setCategory(item.slug)}
            label={item.name}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Review types">
        <FilterChip
          active={reviewType === "all"}
          onClick={() => setReviewType("all")}
          label="All types"
        />
        {visibleTypes.map((type) => (
          <FilterChip
            key={type}
            active={reviewType === type}
            onClick={() => setReviewType(type)}
            label={REVIEW_TYPE_LABELS[type]}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Audience">
        {AUDIENCE_FILTERS.map((item) => (
          <FilterChip
            key={item.value}
            active={audience === item.value}
            onClick={() => setAudience(item.value)}
            label={item.label}
          />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 text-sm text-muted">
          No reviews match those filters yet.
        </p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {filtered.map((review) => {
            const categoryMeta = REVIEW_CATEGORIES.find(
              (item) => item.slug === review.category,
            );
            return (
              <Link
                key={review.slug}
                href={`/reviews/${review.slug}`}
                className="rounded-xl border border-stone-border bg-white p-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <ReviewTypeBadge reviewType={review.reviewType} />
                  <span className="text-xs font-semibold uppercase tracking-wide text-rust">
                    {categoryMeta?.name ?? review.category}
                  </span>
                  <AudienceBadge audience={review.audience} />
                </div>
                <h2 className="mt-3 font-display text-2xl text-forest">
                  {review.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {review.description}
                </p>
                <p className="mt-3 text-xs text-muted">
                  {review.updated ? `Updated ${review.updated}` : ""}
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-sm ${
        active
          ? "bg-forest text-parchment"
          : "border border-stone-border bg-white text-forest"
      }`}
    >
      {label}
    </button>
  );
}
