type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
};

export function PageHero({ eyebrow, title, intro }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-espresso py-20 text-cream sm:py-24 lg:py-28">
      <div className="absolute -right-28 -top-44 h-[440px] w-[440px] rounded-full border border-gold/15" />
      <div className="absolute right-10 top-12 h-48 w-48 rounded-full bg-gold/5 blur-3xl" />
      <div className="shell relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[0.95] tracking-[-0.035em] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-7 max-w-2xl text-base leading-7 text-cream/65 sm:text-lg">{intro}</p>
      </div>
    </section>
  );
}
