import Link from "next/link";
import { ArrowIcon } from "./ArrowIcon";

export function CallToAction() {
  return (
    <section className="bg-gold py-16 sm:py-20">
      <div className="shell flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-espresso/55">Your table is waiting</p>
          <h2 className="mt-3 font-display text-4xl tracking-[-0.025em] sm:text-5xl">Make tonight feel special.</h2>
        </div>
        <Link href="/reservations" className="button-dark shrink-0">Book a table <ArrowIcon className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}
