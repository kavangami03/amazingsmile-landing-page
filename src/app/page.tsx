import { Booking } from "@/components/landing/booking";
import { Comfort } from "@/components/landing/comfort";
import { Doctor } from "@/components/landing/doctor";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { Insurance } from "@/components/landing/insurance";
import { Offer } from "@/components/landing/offer";
import { RequestModal } from "@/components/landing/request-modal";
import { Reviews } from "@/components/landing/reviews";
import { StickyBar } from "@/components/landing/sticky-bar";
import { Steps } from "@/components/landing/steps";

/**
 * New-patient landing page for Meta (Facebook/Instagram) ads. Order follows the research:
 * offer + proof first, the form early (5th) for ready visitors, then the sections that
 * answer objections, then one more call to book. Every "Request" button opens the pop-up form (RequestModal),
 * and falls back to jumping to #book without JavaScript.
 */
export default function LandingPage() {
  return (
    <>
      <Hero />
      <Reviews />
      <Offer />
      <Steps />
      <Booking />
      <Doctor />
      <Comfort />
      <Insurance />
      <Faq />
      <FinalCta />
      <StickyBar />
      <RequestModal />
    </>
  );
}
