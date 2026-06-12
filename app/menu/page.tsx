import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { FoodVisual } from "@/components/FoodVisual";
import { PageHero } from "@/components/PageHero";
import { menuSections } from "@/data/menu";

export const metadata: Metadata = {
  title: "Menu",
  description: "Explore Luna Bistro's seasonal modern European dinner and drinks menu.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero eyebrow="Dinner menu" title="Cooked with the season, served with soul." intro="Our menu moves with the farms, coast, and changing light. Here is a taste of what is on the table now." />

      <div className="sticky top-20 z-30 border-b border-espresso/10 bg-cream/95 backdrop-blur-lg lg:top-[88px]">
        <nav className="shell flex gap-7 overflow-x-auto py-4 text-xs font-bold uppercase tracking-[0.15em] text-espresso/55" aria-label="Menu sections">
          {menuSections.map((section) => <a key={section.id} className="shrink-0 transition hover:text-gold" href={`#${section.id}`}>{section.title}</a>)}
        </nav>
      </div>

      <section className="section-pad bg-cream">
        <div className="shell">
          <div className="mb-16 grid gap-5 sm:grid-cols-3">
            <FoodVisual variant="salad" className="aspect-[4/3] rounded-[1.5rem] sm:translate-y-8" label="Seasonal vegetable starter" />
            <FoodVisual variant="pasta" className="aspect-[4/3] rounded-[1.5rem]" label="Handmade pasta main course" />
            <FoodVisual variant="dessert" className="aspect-[4/3] rounded-[1.5rem] sm:translate-y-8" label="Chocolate dessert" />
          </div>

          <div className="mx-auto max-w-5xl">
            {menuSections.map((section, sectionIndex) => (
              <section id={section.id} key={section.id} className={`scroll-mt-44 py-14 ${sectionIndex !== menuSections.length - 1 ? "border-b border-espresso/15" : ""}`}>
                <div className="grid gap-8 md:grid-cols-[0.34fr_0.66fr] md:gap-14">
                  <div>
                    <p className="eyebrow">0{sectionIndex + 1}</p>
                    <h2 className="mt-3 font-display text-4xl">{section.title}</h2>
                    <p className="mt-3 text-sm text-espresso/50">{section.note}</p>
                  </div>
                  <div className="space-y-7">
                    {section.items.map((item) => (
                      <article key={item.name}>
                        <div className="flex items-baseline gap-3">
                          <h3 className="font-display text-xl sm:text-2xl">{item.name}</h3>
                          <span className="min-w-6 flex-1 border-b border-dotted border-espresso/25" />
                          <span className="font-display text-xl text-gold">{item.price}</span>
                        </div>
                        <div className="mt-2 flex items-start gap-3">
                          <p className="text-sm leading-6 text-espresso/55">{item.description}</p>
                          {item.tag ? <span className="mt-1 rounded-full border border-espresso/15 px-2 py-0.5 text-[0.55rem] font-bold tracking-wider text-espresso/50">{item.tag}</span> : null}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            ))}
            <div className="mt-8 rounded-2xl border border-espresso/10 p-5 text-xs leading-5 text-espresso/50">
              <strong className="text-espresso">Dietary key:</strong> V vegetarian Â· VG vegan Â· GF gluten-free Â· 0% zero-proof. Please tell your server about any allergies. A 20% service charge is added to parties of six or more.
            </div>
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
