import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#17100d] text-cream">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 border-b border-cream/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.8fr_1fr]">
          <div className="max-w-sm">
            <p className="font-display text-4xl">Luna</p>
            <p className="mt-4 text-sm leading-6 text-cream/55">Season-led plates, generous hospitality, and evenings designed to be remembered.</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Explore</p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-cream/60">
              <Link className="transition hover:text-gold" href="/menu">Menu</Link>
              <Link className="transition hover:text-gold" href="/about">Our story</Link>
              <Link className="transition hover:text-gold" href="/reservations">Reservations</Link>
              <Link className="transition hover:text-gold" href="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Visit</p>
            <address className="mt-5 text-sm not-italic leading-6 text-cream/60">18 Willow Street<br />Riverside Quarter<br />Portland, OR 97205</address>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Stay in touch</p>
            <a className="mt-5 block text-sm text-cream/60 transition hover:text-gold" href="tel:+15035550184">(503) 555-0184</a>
            <a className="mt-2 block text-sm text-cream/60 transition hover:text-gold" href="mailto:hello@lunabistro.com">hello@lunabistro.com</a>
            <div className="mt-6 flex gap-4 text-xs font-semibold uppercase tracking-widest text-cream/50">
              <a className="transition hover:text-gold" href="#">Instagram</a>
              <a className="transition hover:text-gold" href="#">Facebook</a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-[0.68rem] uppercase tracking-[0.13em] text-cream/35 sm:flex-row sm:items-center sm:justify-between">
          <p>Â© {new Date().getFullYear()} Luna Bistro. All rights reserved.</p>
          <p>Fictional restaurant concept Â· Crafted for portfolio use</p>
        </div>
      </div>
    </footer>
  );
}
