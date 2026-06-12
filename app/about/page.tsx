import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { FoodVisual } from "@/components/FoodVisual";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Meet the people and philosophy behind Luna Bistro.",
};

const values = [
  { number: "01", title: "Cook with the seasons", text: "We let exceptional local ingredients lead, changing the menu as the landscape changes." },
  { number: "02", title: "Make everyone welcome", text: "Polished never means precious. Our dining room is warm, relaxed, and made for connection." },
  { number: "03", title: "Waste less, value more", text: "Whole-animal cooking, thoughtful sourcing, and close farm relationships keep our footprint lighter." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Our story" title="A restaurant shaped by place and people." intro="Luna began with a simple idea: combine the care of fine dining with the easy warmth of a neighborhood bistro." />
      <section className="section-pad bg-cream">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <FoodVisual variant="chef" className="aspect-[4/4.4] rounded-[2rem]" label="Chef Elena Marlow in the Luna Bistro kitchen" />
            <div className="absolute -bottom-5 -right-2 rounded-2xl bg-espresso p-5 text-cream shadow-xl sm:-right-7">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold">Executive chef</p>
              <p className="mt-1 font-display text-2xl">Elena Marlow</p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="The beginning" title="From late-night idea to neighborhood favorite." intro="After years in kitchens across Copenhagen, Paris, and San Francisco, Chef Elena Marlow returned to the Pacific Northwest with a clear vision: a restaurant where world-class technique supports, rather than overshadows, beautiful ingredients." />
            <p className="mt-5 text-base leading-7 text-espresso/65">Luna opened in 2018 inside a restored corner shop. The original brick, timber, and wide front windows remain, now joined by an open kitchen and a dining room that glows after dark.</p>
            <p className="mt-5 text-base leading-7 text-espresso/65">Today, our team still cooks and hosts with the same belief: the most memorable meals are generous, personal, and shared.</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-parchment">
        <div className="shell">
          <SectionHeading eyebrow="What guides us" title="Simple principles, practiced daily." align="center" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article key={value.number} className="rounded-[1.6rem] border border-espresso/10 bg-cream/70 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                <p className="font-display text-4xl text-gold">{value.number}</p>
                <h3 className="mt-8 font-display text-2xl">{value.title}</h3>
                <p className="mt-4 text-sm leading-6 text-espresso/60">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-espresso text-cream">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          <div>
            <p className="eyebrow">Our community</p>
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">The best ingredients come with a name and a story.</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="border-l border-gold/40 pl-6"><p className="font-display text-3xl text-gold">14</p><p className="mt-2 text-sm leading-6 text-cream/55">regional farms and makers we work with throughout the year</p></div>
            <div className="border-l border-gold/40 pl-6"><p className="font-display text-3xl text-gold">80%</p><p className="mt-2 text-sm leading-6 text-cream/55">of produce sourced within 100 miles during peak season</p></div>
            <div className="border-l border-gold/40 pl-6"><p className="font-display text-3xl text-gold">2018</p><p className="mt-2 text-sm leading-6 text-cream/55">the year Luna first opened its doors to the neighborhood</p></div>
            <div className="border-l border-gold/40 pl-6"><p className="font-display text-3xl text-gold">1 team</p><p className="mt-2 text-sm leading-6 text-cream/55">of cooks, hosts, servers, and makers who bring each night to life</p></div>
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
