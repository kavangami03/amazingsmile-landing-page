import Image from "next/image";
import { ShieldCheck, Tag, Wallet } from "lucide-react";
import { insurance } from "@/config/landing";
import { carrierLogos } from "@/config/insurance";

const icons = [ShieldCheck, Tag, Wallet];

/**
 * ANSWER "how do I pay?". Catches insured visitors the $99 special doesn't apply to, and
 * shows uninsured visitors what comes after the first visit. Three hairline cards, then the
 * carrier logos (from the practice's own logo sheet, via the main site) in a 1px grid.
 * Carrier logos only say who the office works with; they are not endorsements.
 */
export function Insurance() {
  // The carriers named in the main site's insurance copy come first; 12 keeps the grid even
  const logos = carrierLogos.slice(0, 12);

  return (
    <section id="insurance" aria-labelledby="insurance-title" className="bg-canvas section">
      <div className="container-site">
        <h2 id="insurance-title" className="max-w-[22ch] type-h2 text-balance">
          {insurance.title}
        </h2>

        <ul className="mt-stack grid grid-cols-3 gap-4 max-bp1200:grid-cols-1">
          {insurance.cards.map((card, i) => {
            const Icon = icons[i];
            return (
              <li
                key={card.title}
                className="flex flex-col rounded-[1.25rem] border border-line bg-surface p-7"
              >
                <span
                  aria-hidden
                  className="inline-flex size-11 items-center justify-center rounded-full bg-canvas text-link ring-1 ring-line [&_svg]:size-5"
                >
                  <Icon />
                </span>
                <h3 className="mt-5 type-h4">{card.title}</h3>
                <p className="mt-2 max-w-[62ch] flex-1 type-body">{card.text}</p>
                <p className="mt-4 border-t border-line pt-3 text-small font-semibold text-ink max-bp768:text-body">
                  {card.note}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-stack">
          <p className="type-small">{insurance.logosLabel}</p>
          <ul
            aria-label="Insurance carriers"
            className="mt-4 grid grid-cols-6 gap-px overflow-hidden rounded-[1rem] border border-line bg-line max-bp992:grid-cols-4 max-bp576:grid-cols-3"
          >
            {logos.map((carrier) => (
              <li
                key={carrier.name}
                className="flex h-20 items-center justify-center bg-canvas px-4 max-bp576:h-16 max-bp576:px-3"
              >
                <Image
                  src={carrier.logo}
                  alt={carrier.name}
                  sizes="120px"
                  className="max-h-9 w-auto max-w-full object-contain opacity-80 grayscale max-bp576:max-h-7"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
