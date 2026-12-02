import type { Metadata } from "next";
import { ProgrammeExplorer } from "@/components/university/programme-explorer";
import { PROGRAMMES } from "@/lib/university-data";

export const metadata: Metadata = { title: "Programmes", description: "Explore undergraduate, postgraduate, and professional learning pathways at Meridian University." };

export default function ProgrammesPage() {
  return <main className="min-h-screen bg-background"><section className="relative overflow-hidden border-b border-border bg-hero text-white"><div className="grid-pattern-dark pointer-events-none absolute inset-0 opacity-60" /><div className="relative mx-auto max-w-7xl border-x border-white/10 px-6 py-16 sm:px-8 lg:py-24"><p className="font-mono text-[10px] uppercase tracking-[.18em] text-purple-light">Academic catalogue · {PROGRAMMES.length} featured pathways</p><h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-.06em] sm:text-5xl lg:text-6xl">Find the subject that <span className="text-purple-light">moves you.</span></h1><p className="mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">Compare programmes by academic level and school. Programme details shown here are illustrative until confirmed by the institution.</p></div></section><ProgrammeExplorer /></main>;
}
