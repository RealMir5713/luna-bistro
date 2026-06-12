type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, intro, align = "left", light = false }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`mt-5 font-display text-4xl leading-[1.02] tracking-[-0.025em] sm:text-5xl ${light ? "text-cream" : "text-espresso"}`}>{title}</h2>
      {intro ? <p className={`mt-6 text-base leading-7 ${light ? "text-cream/65" : "text-espresso/65"}`}>{intro}</p> : null}
    </div>
  );
}
