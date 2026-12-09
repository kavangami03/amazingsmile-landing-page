import { Phone } from "lucide-react";
import { practice } from "@/config/site";
import { Logo } from "./logo";

/**
 * Landing-page header: logo and a call button, nothing else. No menu, so ad visitors
 * have one path (book or call) and nowhere to wander off to. Static (not sticky): the
 * sticky bottom bar carries the actions on phones.
 */
export function Header() {
  return (
    <header className="border-b border-line bg-canvas">
      <div className="container-site flex h-header items-center justify-between gap-4 max-bp768:h-16">
        <Logo priority className="h-12 max-bp768:h-10 max-bp390:h-9" />
        <a
          href={practice.links.call}
          data-track="call_click"
          data-track-place="header"
          className="inline-flex min-h-11 items-center gap-2 rounded-btn border border-line px-4 font-semibold text-ink transition-colors hover:border-ink [&_svg]:size-4.5 [&_svg]:text-link"
        >
          <Phone aria-hidden />
          <span className="max-bp576:hidden">{practice.phone.display}</span>
          <span className="hidden max-bp576:inline">Call</span>
        </a>
      </div>
    </header>
  );
}
