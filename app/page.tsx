import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { CallToAction } from "@/components/CallToAction";
import { FoodVisual } from "@/components/FoodVisual";
import { Hours } from "@/components/Hours";
import { MapCard } from "@/components/MapCard";
import { SectionHeading } from "@/components/SectionHeading";
import { featuredDishes } from "@/data/menu";

const testimonials = [
  { quote: "The kind of place where every detail feels considered, but nothing feels fussy. We are already planning our next dinner.", name: "Maya R.", detail: "Local Guide" },
  { quote: "Exceptional food, genuinely warm service, and a room that makes you want to linger over one more glass of wine.", name: "Daniel K.", detail: "Anniversary dinner" },
  { quote: "Luna has quickly become our neighborhood favorite. The tagliatelle alone is worth coming back for.", name: "Sophie T.", detail: "Regular guest" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream">
        <div className="shell grid min-h-[calc(100vh-80px)] items-center gap-10 py-12 lg:min-h-[680px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <p className="eyebrow">Modern European · Portland</p>
            <h1 className="display-title mt-6">Dinner under<br /><span className="italic text-gold">a different light.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-espresso/65 sm:text-lg">Season-led plates, thoughtful wines, and warm hospitality in the heart of the Riverside Quarter.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/reservations" className="button-dark">Book a table <ArrowIcon className="h-4 w-4" /></Link>
              <Link href="/menu" className="button-outline">View the menu</Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-espresso/10 pt-6 text-xs uppercase tracking-[0.13em] text-espresso/50">
              <span><b className="mr-2 text-espresso">4.8</b> Guest rating</span>
              <span><b className="mr-2 text-espresso">Tue–Sun</b> Dinner</span>
              <span><b className="mr-2 text-espresso">Since</b> 2018</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[620px] lg:mx-0">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full border border-gold/30 sm:-left-12 sm:-top-12 sm:h-56 sm:w-56" />
            <FoodVisual variant="hero" className="aspect-[4/4.6] rounded-t-[14rem] rounded-b-[2rem] shadow-soft sm:aspect-[5/5.3]" label="Signature plate presented in Luna Bistro's warm dining room" />
            <div className="absolute -bottom-5 -left-2 rounded-2xl bg-espresso px-5 py-4 text-cream shadow-xl sm:-left-8 sm:px-6">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold">Tonight at Luna</p>
              <p className="mt-1 font-display text-xl">Chef’s seasonal tasting</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#efe6d8]">
        <div className="shell">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <SectionHeading eyebrow="From our kitchen" title="A few house favorites" intro="Familiar ingredients, reimagined with restraint and a little surprise." />
            <Link href="/menu" className="group flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-[0.15em]">Explore the full menu <span className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/20 transition group-hover:bg-espresso group-hover:text-cream"><ArrowIcon className="h-4 w-4" /></span></Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredDishes.map((dish, index) => (
              <article key={dish.name} className={`group ${index === 1 ? "md:mt-10" : ""}`}>
                <div className="overflow-hidden rounded-[1.6rem]"><FoodVisual variant={dish.variant} className="aspect-[4/3.4] transition duration-700 group-hover:scale-[1.035]" label={dish.name} /></div>
                <div className="flex items-start justify-between gap-4 px-2 pt-5">
                  <div><h3 className="font-display text-2xl">{dish.name}</h3><p className="mt-2 text-sm text-espresso/55">{dish.description}</p></div>
                  <p className="font-display text-xl text-gold">{dish.price}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad overflow-hidden bg-cream">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <FoodVisual variant="chef" className="aspect-[4/4.5] rounded-[2rem]" label="Luna Bistro executive chef Elena Marlow" />
            <div className="absolute -bottom-6 right-4 max-w-[210px] rounded-2xl bg-gold p-5 text-espresso shadow-xl sm:-right-6">
              <p className="font-display text-2xl italic">“Cook with the season, serve with heart.”</p>
              <p className="mt-3 text-[0.62rem] font-bold uppercase tracking-widest">Chef Elena Marlow</p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Our philosophy" title="Rooted in the season. Made for the moment." intro="Chef Elena Marlow’s cooking draws on European technique and the abundance of the Pacific Northwest. The result is food that feels polished, generous, and deeply connected to place." />
            <p className="mt-5 text-base leading-7 text-espresso/65">We work closely with regional growers, fishers, and makers, allowing the menu to change naturally throughout the year.</p>
            <Link href="/about" className="button-outline mt-8">Discover our story <ArrowIcon className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-espresso text-cream">
        <div className="shell">
          <SectionHeading eyebrow="Guest notes" title="The best evenings are shared" align="center" light />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[2rem] bg-cream/10 lg:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.name} className="bg-espresso p-8 sm:p-10">
                <div className="text-sm tracking-[0.35em] text-gold">★★★★★</div>
                <blockquote className="mt-7 font-display text-2xl leading-9 text-cream/90">“{item.quote}”</blockquote>
                <figcaption className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-gold">{item.name} <span className="font-normal text-cream/35">· {item.detail}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <SectionHeading eyebrow="Find your way" title="A neighborhood table, close to everything." intro="Tucked into the Riverside Quarter, Luna is an easy walk from downtown and the arts district." />
            <address className="mt-8 not-italic text-sm leading-7 text-espresso/65"><strong className="text-espresso">18 Willow Street</strong><br />Riverside Quarter, Portland, OR 97205<br /><a className="transition hover:text-gold" href="tel:+15035550184">(503) 555-0184</a></address>
            <div className="mt-8 max-w-lg"><Hours /></div>
          </div>
          <MapCard />
        </div>
      </section>

      <CallToAction />
    </>
  );
}
