"use client";

import { FormEvent, useState } from "react";

const times = ["5:00 pm", "5:30 pm", "6:00 pm", "6:30 pm", "7:00 pm", "7:30 pm", "8:00 pm", "8:30 pm", "9:00 pm"];

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex min-h-[470px] flex-col items-center justify-center rounded-[2rem] border border-gold/30 bg-white/55 p-8 text-center shadow-soft">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-2xl text-espresso">âœ“</div>
        <p className="mt-7 font-display text-4xl">Your table request is in.</p>
        <p className="mt-4 max-w-md text-sm leading-6 text-espresso/60">Thank you. Our host will confirm your reservation by email or phone shortly.</p>
        <button type="button" className="button-outline mt-8" onClick={() => setSubmitted(false)}>Make another request</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-espresso/10 bg-white/55 p-6 shadow-soft sm:p-8 lg:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Full name</span>
          <input className="field" name="name" type="text" placeholder="Your name" autoComplete="name" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Email</span>
          <input className="field" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Phone</span>
          <input className="field" name="phone" type="tel" placeholder="(503) 555-0123" autoComplete="tel" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Date</span>
          <input className="field" name="date" type="date" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Time</span>
          <select className="field" name="time" defaultValue="" required>
            <option value="" disabled>Select a time</option>
            {times.map((time) => <option key={time}>{time}</option>)}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Number of guests</span>
          <select className="field" name="guests" defaultValue="2" required>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => <option key={number} value={number}>{number} {number === 1 ? "guest" : "guests"}</option>)}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Special requests <span className="font-normal normal-case tracking-normal text-espresso/35">(optional)</span></span>
          <textarea className="field min-h-28 resize-y" name="requests" placeholder="Allergies, celebrations, accessibility needs..." />
        </label>
      </div>
      <button className="button-dark mt-7 w-full sm:w-auto" type="submit">Request reservation</button>
      <p className="mt-5 text-xs leading-5 text-espresso/45">Reservations are confirmed by our host team. For parties of 9 or more, please call us directly.</p>
    </form>
  );
}
