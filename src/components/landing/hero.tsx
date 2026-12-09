import Image from "next/image";
import { Check, Lock, MessageSquare, Phone } from "lucide-react";
import { booking, hero } from "@/config/landing";
import { images } from "@/config/images";
import { practice } from "@/config/site";
import { LeadForm } from "./lead-form";
import { RatingBadge } from "./rating";

/**
 * HERO (orient + convert), price-led like the Hampton Family Dental new-patient page
 * (client request, 9 Dec 2026), with Amazing Smiles’ own offer and facts.
 * - Desktop: offer, proof and a three-photo collage on the left; the short request form on
 *   the right (`id="book"`), with what the visit includes listed under it.
 * - Phones: headline and proof, then the form straight away, then the checklist, the photos
 *   and the call/text links. The H1 text is the LCP on phones; nothing here animates.
 * Message match with the Meta ad: keep the ad headline and this H1 the same.
 */
export function Hero() {
  const lead = images.galleryHero;
  const sideA = images.homeHero;
  const sideB = images.specialsHero;
  const dentist = images.doctorPortrait;

  return (
    <section
      aria-labelledby="hero-title"
      className="overflow-x-clip bg-surface pt-[clamp(1.75rem,1rem+3vw,4.5rem)] pb-[clamp(2.5rem,1.5rem+4vw,5.5rem)]"
    >
      <div className="container-site grid grid-cols-12 items-start gap-x-grid gap-y-8">
        <div className="col-span-7 max-bp1200:col-span-6 max-bp992:contents">
          {/* Offer + proof */}
          <div className="max-bp992:order-1 max-bp992:col-span-12">
            <p className="type-eyebrow">{hero.eyebrow}</p>

            <h1
              id="hero-title"
              className="mt-3 font-display text-[clamp(2.625rem,1.6rem+3.8vw,5.25rem)] leading-[1.04] font-bold tracking-[-0.035em] text-ink"
            >
              New Patient
              <br />
              Special: <span className="whitespace-nowrap text-link">{hero.title.price}</span>
            </h1>

            <p className="mt-5 inline-flex max-w-full items-center gap-2.5 rounded-full border border-accent-300 bg-canvas py-2 pr-4 pl-2 font-semibold text-ink shadow-[0_3px_14px_-8px_rgb(14_24_56/0.5)]">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary [&_svg]:size-3.5">
                <Check aria-hidden strokeWidth={3.2} />
              </span>
              {hero.pill}
            </p>

            <p className="mt-5 type-lead max-w-[34rem] text-copy">{hero.lead}</p>

            <RatingBadge place="hero" className="mt-3" />
          </div>

          {/* Collage: the smiling patient leads, two care photos beside it */}
          {lead.src && sideA.src && sideB.src && (
            <div className="mt-8 flex h-72 gap-3 max-bp1200:h-64 max-bp992:order-4 max-bp992:col-span-12 max-bp992:mt-0 max-bp992:grid max-bp992:h-auto max-bp992:grid-cols-2">
              <figure className="relative w-[56%] overflow-hidden rounded-[1.25rem] bg-accent-100 ring-1 ring-line max-bp992:col-span-2 max-bp992:aspect-[16/9] max-bp992:w-full">
                <Image
                  src={lead.src}
                  alt={lead.alt}
                  fill
                  fetchPriority="high"
                  loading="eager"
                  quality={85}
                  placeholder="blur"
                  sizes="(max-width: 991px) 92vw, (max-width: 1199px) 28vw, 26vw"
                  className="object-cover"
                  style={{ objectPosition: "30% 35%" }}
                />
                <figcaption className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2.5 rounded-[0.875rem] border border-line bg-canvas py-1.5 pr-4 pl-1.5 shadow-card">
                  {dentist.src && (
                    <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-accent-100">
                      <Image
                        src={dentist.src}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-cover"
                        style={{ objectPosition: "50% 22%" }}
                      />
                    </span>
                  )}
                  <span className="leading-tight">
                    <span className="block text-small text-muted">{hero.dentistCard.note}</span>
                    <span className="block text-small font-semibold text-ink">
                      {hero.dentistCard.name}
                    </span>
                  </span>
                </figcaption>
              </figure>

              <div className="flex w-[44%] flex-col gap-3 max-bp992:contents">
                {[sideA, sideB].map((photo) => (
                  <div
                    key={photo.alt}
                    className="relative flex-1 overflow-hidden rounded-[1.25rem] bg-accent-100 ring-1 ring-line max-bp992:aspect-[4/3]"
                  >
                    <Image
                      src={photo.src!}
                      alt={photo.alt}
                      fill
                      quality={75}
                      sizes="(max-width: 991px) 46vw, 20vw"
                      className="object-cover"
                      style={{ objectPosition: photo.position }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Low-commitment options */}
          <div className="mt-6 max-bp992:order-5 max-bp992:col-span-12 max-bp992:mt-0">
            <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
              <span className="mr-2 text-copy">Prefer to talk?</span>
              <a
                href={practice.links.call}
                data-track="call_click"
                data-track-place="hero"
                className="inline-flex min-h-11 items-center gap-2 rounded-btn px-2 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink [&_svg]:size-4.5 [&_svg]:text-link"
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
                className="inline-flex min-h-11 items-center gap-2 rounded-btn px-2 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink [&_svg]:size-4.5 [&_svg]:text-link"
              >
                <MessageSquare aria-hidden /> Text
              </a>
            </div>
            <p className="mt-2 type-small">
              {hero.insuranceNote}{" "}
              <a href="#insurance" className="link">
                {hero.insuranceLink}
              </a>
            </p>
          </div>
        </div>

        {/* The request form, with what the visit includes right under the button */}
        <div
          id="book"
          className="col-[8/span_5] max-bp1200:col-[7/span_6] max-bp992:order-2 max-bp992:col-span-12"
        >
          <div className="rounded-[1.5rem] border border-line bg-canvas p-[clamp(1.25rem,0.8rem+1.6vw,2rem)] shadow-card">
            <h2 id="book-title" className="type-h4 text-balance">
              {booking.title}
            </h2>
            <p className="mt-1.5 mb-5 type-body">{hero.formLead}</p>
            <LeadForm variant="compact" noteId="form-note" />
            <p
              id="form-note"
              className="mt-4 flex gap-2 type-small [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0"
            >
              <Lock aria-hidden />
              <span>
                {booking.privacy}{" "}
                <a href={practice.links.privacy} target="_blank" rel="noopener" className="link">
                  Privacy policy
                </a>
              </span>
            </p>
          </div>

          <ul aria-label="What your visit includes" className="mt-3 grid gap-2">
            {hero.included.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-[0.875rem] border border-line bg-canvas px-4 py-2.5 font-semibold text-ink shadow-[0_2px_10px_-6px_rgb(14_24_56/0.25)]"
              >
                <span className="inline-flex size-5.5 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary [&_svg]:size-3">
                  <Check aria-hidden strokeWidth={3.4} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
