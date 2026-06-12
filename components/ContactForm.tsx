"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex min-h-[440px] flex-col items-center justify-center rounded-[2rem] bg-white/55 p-8 text-center shadow-soft">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold font-bold">âœ“</div>
        <h2 className="mt-6 font-display text-4xl">Message received.</h2>
        <p className="mt-4 max-w-sm text-sm leading-6 text-espresso/60">Our team will get back to you within one business day.</p>
        <button className="button-outline mt-7" type="button" onClick={() => setSent(false)}>Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-[2rem] bg-white/55 p-6 shadow-soft sm:p-8 lg:p-10">
      <h2 className="font-display text-4xl">Send us a note</h2>
      <p className="mt-3 text-sm leading-6 text-espresso/55">For general inquiries, private dining, press, or partnership requests.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label>
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Name</span>
          <input className="field" name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Email</span>
          <input className="field" name="email" type="email" autoComplete="email" required />
        </label>
        <label className="sm:col-span-2">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Subject</span>
          <select className="field" name="subject" defaultValue="General inquiry">
            <option>General inquiry</option>
            <option>Private dining</option>
            <option>Press and media</option>
            <option>Careers</option>
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.13em] text-espresso/65">Message</span>
          <textarea className="field min-h-36 resize-y" name="message" required />
        </label>
      </div>
      <button className="button-dark mt-7" type="submit">Send message</button>
    </form>
  );
}
