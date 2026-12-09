import { Lock, MapPin, MessageSquare, Phone } from "lucide-react";
import { booking } from "@/config/landing";
import { practice } from "@/config/site";
import { LeadForm } from "./lead-form";

/**
 * CONVERT. The form is the hero of this section: on phones it comes straight after the
 * heading; the call/text card, hours and address follow it. On desktop the form card sits
 * on the right (7 cols) and the contact details on the left (5 cols).
 * `id="book"` is the target of every "Request my $99 visit" button on the page.
 */
export function Booking() {
  return (
    <section id="book" aria-labelledby="book-title" className="bg-surface section">
      <div className="container-site grid grid-cols-12 items-start gap-x-grid gap-y-8">
        <div className="col-span-5 max-bp992:contents">
          <div className="max-bp992:order-1 max-bp992:col-span-12">
            <h2 id="book-title" className="type-h2 text-balance">
              {booking.title}
            </h2>
            <p className="mt-4 type-lead">{booking.lead}</p>
          </div>

          <div className="mt-8 rounded-[1.25rem] border border-line bg-canvas p-6 max-bp992:order-3 max-bp992:col-span-12 max-bp992:mt-0">
            <p className="font-display text-h5 leading-[1.4] font-semibold text-ink">
              {booking.alt} <span className="whitespace-nowrap">{practice.phone.display}</span>.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 max-bp390:grid-cols-1">
              <a
                href={practice.links.call}
                data-track="call_click"
                data-track-place="booking"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-btn bg-primary px-5 font-semibold text-on-primary transition-colors hover:bg-primary-hover [&_svg]:size-4.5"
              >
                <Phone aria-hidden /> Call us
              </a>
              <a
                href={practice.links.text}
                data-track="text_click"
                data-track-place="booking"
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-btn border border-line px-5 font-semibold text-ink transition-colors hover:border-ink [&_svg]:size-4.5"
              >
                <MessageSquare aria-hidden /> Text us
              </a>
            </div>

            <h3 className="mt-7 text-small font-semibold tracking-[0.08em] text-muted uppercase">
              Office hours
            </h3>
            <table className="mt-2 w-full text-body">
              <caption className="sr-only">Office hours</caption>
              <tbody>
                {practice.hours.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-0">
                    <th scope="row" className="py-2 pr-4 text-left font-normal text-copy">
                      {row.label}
                    </th>
                    <td className="py-2 text-right font-semibold whitespace-nowrap text-ink tabular-nums">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <address className="mt-6 flex gap-3 text-copy not-italic [&_svg]:mt-1 [&_svg]:size-4.5 [&_svg]:shrink-0 [&_svg]:text-link">
              <MapPin aria-hidden />
              <span>
                {practice.address.street}
                <br />
                {practice.address.city}, {practice.address.region} {practice.address.postalCode}
                <br />
                <a
                  href={practice.links.directions}
                  target="_blank"
                  rel="noopener"
                  data-track="directions_click"
                  data-track-place="booking"
                  className="mt-1 inline-flex min-h-11 items-center font-semibold link"
                >
                  Get directions<span className="sr-only"> (opens Google Maps)</span>
                </a>
              </span>
            </address>
          </div>
        </div>

        <div className="col-span-7 rounded-[1.5rem] border border-line bg-canvas p-[clamp(1.25rem,0.8rem+2vw,2.5rem)] shadow-card max-bp992:order-2 max-bp992:col-span-12">
          <LeadForm noteId="form-note" />
          <p
            id="form-note"
            className="mt-5 flex gap-2 type-small [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0"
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
      </div>
    </section>
  );
}
