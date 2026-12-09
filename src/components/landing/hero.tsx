import Image from "next/image";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { hero } from "@/config/landing";
import { images } from "@/config/images";
import { OFFER } from "@/config/offer";
import { practice } from "@/config/site";
import { RatingBadge } from "./rating";

/**
 * HERO (orient + convert). Message match with the Meta ad: the H1 is the ad's offer, word
 * for word. On a phone in the Facebook/Instagram app (~390×700 visible) the offer, the
 * promise, the Google rating and the book button all fit before any scrolling.
 * Photo: a bright, happy patient checking her smile (stock, Magnific; chosen by the client
 * on 9 Dec 2026 to grab attention). It sits beside the text on desktop and under the buttons
 * on phones, so on phones the H1 text (not the photo) is the LCP element. A chip with the
 * real Dr. Dudhat keeps a real face in the hero. Nothing here animates.
 */
export function Hero() {
  const photo = images.galleryHero;
  const dentist = images.doctorPortrait;

  return (
    <section
      aria-labelledby="hero-title"
      className="overflow-x-clip bg-surface pt-[clamp(1.75rem,1rem+3vw,5rem)] pb-[clamp(2.5rem,1.5rem+4vw,6rem)]"
    >
      <div className="container-site grid grid-cols-12 items-center gap-x-grid gap-y-8">
        <div className="col-span-7 max-bp992:col-span-12">
          <p className="type-eyebrow">{hero.eyebrow}</p>

          <h1 id="hero-title" className="mt-3 text-balance">
            <span className="block font-display text-[clamp(2.375rem,1.6rem+3.6vw,5.25rem)] leading-[1.02] font-bold tracking-[-0.03em] text-ink">
              {hero.title.offer}:
            </span>
            <span className="mt-2 block font-display text-[clamp(1.5rem,1.25rem+1.25vw,2.75rem)] leading-[1.15] font-semibold tracking-[-0.015em] text-link">
              {hero.title.includes}
            </span>
          </h1>

          <p className="mt-5 type-lead max-w-[34rem] text-copy">{hero.lead}</p>

          <RatingBadge place="hero" className="mt-4" />

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 max-bp576:flex-col max-bp576:items-stretch">
            <a
              href="#book"
              data-request-modal
              data-track="cta_click"
              data-track-place="hero"
              className="inline-flex min-h-15 items-center justify-center gap-2 rounded-btn bg-primary px-8 text-lead font-semibold text-on-primary shadow-[0_10px_24px_-12px_rgb(14_24_56/0.55)] transition-colors hover:bg-primary-hover [&_svg]:size-5"
            >
              {OFFER.cta} <ArrowRight aria-hidden />
            </a>
            <div className="flex items-center gap-2 max-bp576:justify-center">
              <a
                href={practice.links.call}
                data-track="call_click"
                data-track-place="hero"
                className="inline-flex min-h-12 items-center gap-2 rounded-btn px-3 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink [&_svg]:size-4.5 [&_svg]:text-link"
              >
                <Phone aria-hidden /> Call {practice.phone.display}
              </a>
              <span aria-hidden className="text-muted">
                ·
              </span>
              <a
                href={practice.links.text}
                data-track="text_click"
                data-track-place="hero"
                className="inline-flex min-h-12 items-center gap-2 rounded-btn px-3 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink [&_svg]:size-4.5 [&_svg]:text-link"
              >
                <MessageSquare aria-hidden /> Text
              </a>
            </div>
          </div>

          <p className="mt-4 type-small">
            {hero.insuranceNote}{" "}
            <a href="#insurance" className="link">
              {hero.insuranceLink}
            </a>
          </p>
        </div>

        {photo.src && (
          <figure className="relative col-span-5 max-bp992:col-span-12 max-bp992:mx-auto max-bp992:w-full max-bp992:max-w-[36rem]">
            <div className="relative aspect-square overflow-hidden rounded-t-[999px] rounded-b-[1.75rem] bg-accent-100 max-bp992:aspect-[4/3] max-bp992:rounded-t-[1.75rem]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload
                fetchPriority="high"
                quality={85}
                placeholder="blur"
                sizes="(max-width: 991px) min(36rem, 90vw), (max-width: 1599px) 38vw, 560px"
                className="object-cover"
                style={{ objectPosition: "30% 40%" }}
              />
            </div>
            <figcaption className="absolute bottom-5 left-5 flex max-w-[calc(100%-2.5rem)] items-center gap-3 rounded-[1rem] border border-line bg-canvas py-2.5 pr-5 pl-2.5 shadow-card">
              {dentist.src && (
                <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-accent-100 ring-2 ring-accent-100">
                  <Image
                    src={dentist.src}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                    style={{ objectPosition: "50% 22%" }}
                  />
                </span>
              )}
              <span>
                <span className="block type-small">{hero.dentistCard.note}</span>
                <span className="block font-semibold text-ink">{hero.dentistCard.name}</span>
              </span>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
