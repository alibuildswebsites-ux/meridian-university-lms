import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/university/enquiry-form";
import { Reveal } from "@/components/reveal";
import { CONTACT_CHANNELS, UNIVERSITY } from "@/lib/university-data";

export const metadata: Metadata = { title: "Contact", description: "Contact Meridian University for admissions, programme, research, and campus enquiries." };
const ICONS = [Mail, Phone, MapPin];

export default function ContactPage() {
  return <main className="min-h-screen bg-background"><section className="relative overflow-hidden bg-hero text-white"><div className="grid-pattern-dark pointer-events-none absolute inset-0 opacity-60" /><div className="relative mx-auto max-w-7xl border-x border-white/10 px-6 py-16 sm:px-8 lg:py-24"><p className="font-mono text-[10px] uppercase tracking-[.18em] text-purple-light">Contact the university</p><h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-.06em] sm:text-5xl lg:text-6xl">Good questions deserve <span className="text-purple-light">a conversation.</span></h1><p className="mt-6 max-w-2xl text-sm leading-7 text-white/55">Reach the right team for admissions, academic programmes, research partnerships, and campus information.</p></div></section><section className="mx-auto max-w-7xl border-x border-b border-border px-6 py-12 sm:px-8 lg:py-16"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-purple">University contacts</p><h2 className="mt-4 font-display text-2xl font-bold tracking-[-.04em]">Connect with {UNIVERSITY.shortName}.</h2><div className="mt-7 space-y-3">{CONTACT_CHANNELS.map((channel, index) => { const Icon = ICONS[index]; return <Reveal key={channel.label} delay={index * .05}><div className="rounded-xl border border-border bg-surface p-4"><span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.15em] text-purple"><Icon className="h-3.5 w-3.5" />{channel.label}</span><p className="mt-2 text-sm font-semibold">{channel.value}</p><p className="mt-1 text-[11px] leading-5 text-muted">{channel.note}</p></div></Reveal>; })}</div></div><EnquiryForm /></div></section></main>;
}
