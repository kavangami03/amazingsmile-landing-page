import { ExternalLink } from "lucide-react";
import { reviews } from "@/config/landing";
import { practice } from "@/config/site";
import { StarRow } from "./rating";

/**
 * PROVE (volume). One graphic idea: the oversized 4.8. Real Google reviews, verbatim, in a
 * swipe row on phones (scroll-snap, no JS, next card peeks so people know to swipe) and a
 * 2×2 grid on desktop. The rating links to the Google listing so it can be checked.
 */
export function Reviews() {
  const { rating, count } = practice.googleRating;

  return (
    <section aria-labelledby="reviews-title" className="border-y border-line bg-canvas section-sm">
      <div className="container-site grid grid-cols-12 gap-x-grid gap-y-8">
        <div className="col-span-4 max-bp1200:col-span-12 max-bp1200:flex max-bp1200:flex-wrap max-bp1200:items-end max-bp1200:justify-between max-bp1200:gap-6">
          <div>
            <h2 id="reviews-title" className="type-h3 text-balance">
              {reviews.title}
            </h2>
            <p className="mt-5 flex items-end gap-4">
              <span className="font-display text-[clamp(4rem,3rem+5vw,8.5rem)] leading-[0.85] font-bold tracking-[-0.04em] text-ink tabular-nums">
                {rating}
              </span>
              <span className="pb-1">
                <StarRow className="text-h5" />
                <span className="mt-1 block text-copy">
                  from <strong className="font-semibold text-ink tabular-nums">{count}</strong>{" "}
                  reviews
                </span>
              </span>
            </p>
          </div>
          <a
            href={practice.links.googleListing}
            target="_blank"
            rel="noopener"
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold link max-bp1200:mt-0 [&_svg]:size-4"
          >
            Read them on Google <ExternalLink aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <ul
          aria-label="Patient reviews"
          // Scrolls sideways on phones, so keyboard users must be able to focus it
          tabIndex={0}
          className="col-span-8 no-scrollbar grid grid-cols-2 gap-4 max-bp1200:col-span-12 max-bp768:-mx-[var(--spacing-gutter)] max-bp768:flex max-bp768:snap-x max-bp768:snap-mandatory max-bp768:scroll-px-[var(--spacing-gutter)] max-bp768:overflow-x-auto max-bp768:px-[var(--spacing-gutter)] max-bp768:pb-2"
        >
          {reviews.items.map((review) => (
            <li
              key={review.name}
              className="flex flex-col rounded-card border border-line bg-surface p-6 max-bp768:w-[82%] max-bp768:shrink-0 max-bp768:snap-start"
            >
              <figure className="flex h-full flex-col">
                <StarRow className="text-body" />
                <blockquote className="mt-3 flex-1 text-body leading-relaxed text-copy">
                  <p>&ldquo;{review.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-4 border-t border-line pt-3 text-small">
                  <span className="font-semibold text-ink">{review.name}</span>
                  <span className="text-muted"> · Google review</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
