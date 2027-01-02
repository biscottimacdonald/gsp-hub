import { AUDIENCE_LABELS, type Audience } from "@/lib/audience";

export function AudienceBadge({ audience }: { audience: Audience }) {
  return (
    <span className="inline-flex rounded-full border border-stone-border bg-stone px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-muted">
      {AUDIENCE_LABELS[audience]}
    </span>
  );
}
