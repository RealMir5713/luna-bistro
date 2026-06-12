import type { Metadata } from "next";
import { Hours } from "@/components/Hours";
import { PageHero } from "@/components/PageHero";
import { ReservationForm } from "@/components/ReservationForm";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Reserve your table at Luna Bistro in Portland's Riverside Quarter.",
};

export default function ReservationsPage() {
  return (
    <>
      <PageHero eyebrow="Reservations" title="Let us save you a seat." intro="Join us for an evening of seasonal cooking and genuine hospitality. Select your preferred date and time below." />
      <section className="section-pad bg-cream">
        <div className="shell grid gap-12 lg:grid-cols-[0.68fr_0.32fr] lg:items-start lg:gap-16">
          <ReservationForm />
          <aside className="space-y-9 lg:sticky lg:top-32">
            <div>
              <p className="eyebrow">Dining hours</p>
              <div className="mt-6"><Hours /></div>
            </div>
            <div className="rounded-[1.5rem] bg-parchment p-6">
              <h2 className="font-display text-2xl">Good to know</h2>
              <ul className="mt-5 space-y-4 text-sm leading-6 text-espresso/60">
                <li>We hold tables for 15 minutes after the reservation time.</li>
                <li>Most reservations are planned for a two-hour dining experience.</li>
                <li>Children are warmly welcome. High chairs are available on request.</li>
                <li>For groups of 9+, call <a className="font-semibold text-espresso underline decoration-gold underline-offset-4" href="tel:+15035550184">(503) 555-0184</a>.</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-espresso/45">Need help?</p>
              <a href="mailto:reservations@lunabistro.com" className="mt-2 block font-display text-xl transition hover:text-gold">reservations@lunabistro.com</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
