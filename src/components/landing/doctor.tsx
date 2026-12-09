import Image from "next/image";
import { doctor } from "@/config/landing";
import { images } from "@/config/images";

/**
 * TRUST: one named dentist (the main contrast with DSO chains). The real portrait of
 * Dr. Dudhat (supplied by the practice) on the left, bio, facts and a pull-quote from a real
 * Google review on the right. One graphic idea: the oversized quotation mark.
 * On phones the portrait comes first as a wide crop, then the text.
 */
export function Doctor() {
  const portrait = images.doctorPortrait;

  return (
    <section aria-labelledby="doctor-title" className="bg-canvas section">
      <div className="container-site grid grid-cols-12 items-center gap-x-grid gap-y-8">
        {portrait.src && (
          <div className="relative col-span-5 aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-accent-100 max-bp992:col-span-12 max-bp992:mx-auto max-bp992:aspect-[4/3] max-bp992:w-full max-bp992:max-w-[36rem]">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              quality={80}
              sizes="(max-width: 991px) min(36rem, 90vw), 40vw"
              className="object-cover"
              style={{ objectPosition: "50% 12%" }}
            />
          </div>
        )}

        <div className="col-span-6 col-start-7 max-bp992:col-span-12 max-bp992:col-start-1">
          <h2 id="doctor-title" className="type-h2 text-balance">
            {doctor.title}
          </h2>
          <div className="mt-5 space-y-4">
            {doctor.paragraphs.map((p) => (
              <p key={p} className="type-lead text-copy">
                {p}
              </p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-3 border-y border-line max-bp576:grid-cols-1">
            {doctor.facts.map((fact) => (
              <div
                key={fact.label}
                className="border-line py-4 pr-4 not-first:border-l not-first:pl-4 max-bp576:flex max-bp576:justify-between max-bp576:gap-4 max-bp576:pr-0 max-bp576:not-first:border-t max-bp576:not-first:border-l-0 max-bp576:not-first:pl-0"
              >
                <dt className="type-small">{fact.label}</dt>
                <dd className="mt-1 font-semibold text-ink max-bp576:mt-0 max-bp576:text-right">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <figure className="relative mt-10">
            <span
              aria-hidden
              className="absolute -top-3 left-0 font-display text-[clamp(5rem,3.5rem+6vw,9rem)] leading-[0.7] text-accent-300 select-none"
            >
              &ldquo;
            </span>
            <blockquote className="relative pl-[clamp(3rem,2rem+4vw,5.5rem)]">
              <p className="font-display text-[clamp(1.25rem,1.1rem+0.8vw,1.875rem)] leading-[1.45] font-medium text-ink">
                {doctor.quote.text}
              </p>
            </blockquote>
            <figcaption className="mt-3 pl-[clamp(3rem,2rem+4vw,5.5rem)] type-small">
              {doctor.quote.name}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
