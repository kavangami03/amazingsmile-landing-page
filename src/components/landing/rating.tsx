import { Star } from "lucide-react";
import { practice } from "@/config/site";
import { cn } from "@/lib/utils";

/** Five stars, filled to the rating. Decorative: the text next to it carries the meaning. */
export function StarRow({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex gap-0.5 text-star", className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="size-[1.05em] fill-current" strokeWidth={0} />
      ))}
    </span>
  );
}

/**
 * "★★★★★ 4.8 · 223 Google reviews", linked to the practice's Google listing so the
 * number can be checked. Values come from site.ts (re-check before launch).
 */
export function RatingBadge({ className, place }: { className?: string; place: string }) {
  const { rating, count } = practice.googleRating;
  return (
    <a
      href={practice.links.googleListing}
      target="_blank"
      rel="noopener"
      data-track="cta_click"
      data-track-place={`rating-${place}`}
      className={cn(
        "inline-flex min-h-11 flex-wrap items-center gap-x-2 gap-y-1 text-copy decoration-line underline-offset-4 hover:underline",
        className,
      )}
    >
      <StarRow className="text-lead" />
      <span>
        <strong className="font-semibold text-ink tabular-nums">{rating}</strong>
        <span className="text-muted"> · </span>
        <span className="tabular-nums">{count}</span> Google reviews
      </span>
    </a>
  );
}
