export function MapCard() {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-[#d8cfba] shadow-soft" role="img" aria-label="Map placeholder showing Luna Bistro in the Riverside Quarter">
      <div className="absolute inset-0 opacity-45 [background-image:linear-gradient(30deg,transparent_45%,#9d927b_46%,#9d927b_48%,transparent_49%),linear-gradient(120deg,transparent_45%,#9d927b_46%,#9d927b_48%,transparent_49%)] [background-size:95px_95px]" />
      <div className="absolute left-[18%] top-0 h-full w-8 rotate-12 bg-cream/75" />
      <div className="absolute left-0 top-[34%] h-10 w-full -rotate-6 bg-cream/80" />
      <div className="absolute bottom-0 right-[19%] h-full w-6 -rotate-[28deg] bg-cream/60" />
      <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-espresso shadow-2xl">
        <span className="font-display text-3xl text-gold">L</span>
        <span className="absolute -bottom-2 h-5 w-5 rotate-45 bg-espresso" />
      </div>
      <div className="absolute bottom-5 left-5 rounded-full bg-cream px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-espresso shadow-lg">Riverside Quarter</div>
    </div>
  );
}
