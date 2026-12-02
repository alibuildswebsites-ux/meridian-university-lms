"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function EnquiryForm() {
  const [sent, setSent] = useState(false);
  return <form onSubmit={(event) => { event.preventDefault(); setSent(true); }} className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
    <p className="font-mono text-[10px] uppercase tracking-[.17em] text-purple">Send an enquiry</p>
    <h2 className="mt-3 font-display text-xl font-semibold">What would you like to know?</h2>
    <p className="mt-2 text-xs leading-5 text-muted">Prototype form only. No message is sent or stored.</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      <label className="block text-xs font-semibold">Your name<input required className="portal-input mt-2" placeholder="Full name" /></label>
      <label className="block text-xs font-semibold">Email address<input required type="email" className="portal-input mt-2" placeholder="you@example.com" /></label>
      <label className="block text-xs font-semibold sm:col-span-2">Area of enquiry<select className="portal-input mt-2" defaultValue="Admissions"><option>Admissions</option><option>Programmes</option><option>Research partnerships</option><option>Campus and student life</option><option>Other</option></select></label>
      <label className="block text-xs font-semibold sm:col-span-2">Message<textarea required rows={4} className="portal-input mt-2 resize-y" placeholder="Tell us what you would like to understand…" /></label>
    </div>
    <button type="submit" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-purple px-5 text-sm font-semibold text-white transition hover:bg-[#4f3aae]"><Send className="h-4 w-4" /> Preview enquiry</button>
    {sent ? <p role="status" className="mt-4 flex items-center gap-2 rounded-lg bg-purple-soft p-3 text-xs text-purple"><CheckCircle2 className="h-4 w-4 shrink-0" />Your message passed the local prototype form. It has not been sent to the university.</p> : null}
  </form>;
}
