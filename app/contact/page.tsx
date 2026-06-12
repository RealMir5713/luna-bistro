import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Hours } from "@/components/Hours";
import { MapCard } from "@/components/MapCard";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Contact", description: "Contact Luna Bistro or find us in Portland's Riverside Quarter." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Come by, call, or send a note." intro="Questions, private dining plans, or just looking for directions? Our team is here to help." />
      <section className="section-pad bg-cream">
        <div className="shell grid gap-12 lg:grid-cols-[0.44fr_0.56fr] lg:gap-16">
          <div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
              <div><p className="eyebrow">Visit us</p><address className="mt-4 not-italic text-base leading-7 text-espresso/65"><strong className="text-espresso">Luna Bistro</strong><br />18 Willow Street<br />Riverside Quarter<br />Portland, OR 97205</address></div>
              <div><p className="eyebrow">Talk to us</p><div className="mt-4 space-y-2 text-base text-espresso/65"><a className="block transition hover:text-gold" href="tel:+15035550184">(503) 555-0184</a><a className="block transition hover:text-gold" href="mailto:hello@lunabistro.com">hello@lunabistro.com</a></div></div>
            </div>
            <div className="mt-10 border-t border-espresso/10 pt-10"><p className="eyebrow">Opening hours</p><div className="mt-6"><Hours /></div></div>
            <div className="mt-8 rounded-2xl bg-parchment p-6 text-sm leading-6 text-espresso/60"><strong className="text-espresso">Looking to reserve?</strong><br />The fastest way is through our <Link className="font-semibold underline decoration-gold underline-offset-4" href="/reservations">online reservation form</Link>.</div>
          </div>
          <ContactForm />
        </div>
        <div className="mt-16"><MapCard /></div>
      </section>
    </>
  );
}
