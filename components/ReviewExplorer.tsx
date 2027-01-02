"use client";

import { useState } from "react";
import { AudienceBadge } from "@/components/AudienceBadge";
import { LocaleLink } from "@/components/LocaleLink";
import { useLocale } from "@/components/LocaleProvider";
import { ReviewTypeBadge } from "@/components/ReviewTypeBadge";
import {
  matchesAudience,
  type AudienceFilter,
} from "@/lib/audience";
import { interpolate } from "@/lib/i18n/messages";
import {
  REVIEW_CATEGORIES,
  getVisibleReviewTypes,
} from "@/lib/review-meta";
import type { Review, ReviewCategorySlug, ReviewType } from "@/lib/types";

type ReviewCard = Pick<
  Review,
  "slug" | "title" | "description" | "category" | "reviewType" | "audience" | "updated"
>;

export function ReviewExplorer({ reviews }: { reviews: ReviewCard[] }) {
  const { messages } = useLocale();
  const [category, setCategory] = useState<ReviewCategorySlug | "all">("all");
  const [reviewType, setReviewType] = useState<ReviewType | "all">("all");
  const [audience, setAudience] = useState<AudienceFilter>("all");
  const visibleTypes = getVisibleReviewTypes();
  const audienceFilters: { value: AudienceFilter; label: string }[] = [
    { value: "all", label: messages.audience.all },
    { value: "owners", label: messages.audience.owners },
    { value: "field", label: messages.audience.field },
    { value: "both", label: messages.audience.both },
  ];

  const filtered = reviews.filter((review) => {
    if (category !== "all" && review.category !== category) return false;
    if (reviewType !== "all" && review.reviewType !== reviewType) return false;
    if (!matchesAudience(review.audience, audience)) return false;
    return true;
  });

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={messages.reviews.categoriesAria}>
        <FilterChip
          active={category === "all"}
          onClick={() => setCategory("all")}
          label={messages.reviews.allCategories}
        />
        {REVIEW_CATEGORIES.map((item) => (
          <FilterChip
            key={item.slug}
            active={category === item.slug}
            onClick={() => setCategory(item.slug)}
            label={messages.reviews.category[item.slug]}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label={messages.reviews.typesAria}>
        <FilterChip
          active={reviewType === "all"}
          onClick={() => setReviewType("all")}
          label={messages.reviews.allTypes}
        />
        {visibleTypes.map((type) => (
          <FilterChip
            key={type}
            active={reviewType === type}
            onClick={() => setReviewType(type)}
            label={messages.reviews.types[type]}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label={messages.audience.filter}>
        {audienceFilters.map((item) => (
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
          {messages.reviews.empty}
        </p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {filtered.map((review) => (
            <LocaleLink
              key={review.slug}
              href={`/reviews/${review.slug}`}
              className="rounded-xl border border-stone-border bg-white p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <ReviewTypeBadge reviewType={review.reviewType} />
                <span className="text-xs font-semibold uppercase tracking-wide text-rust">
                  {messages.reviews.category[review.category]}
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
                {review.updated
                  ? interpolate(messages.common.updated, { date: review.updated })
                  : ""}
              </p>
            </LocaleLink>
          ))}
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
