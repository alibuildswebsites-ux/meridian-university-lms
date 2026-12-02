import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BadgeCheck, Clock3, GraduationCap } from "lucide-react";
import { PROGRAMMES } from "@/lib/university-data";

export function generateStaticParams() { return PROGRAMMES.map((programme) => ({ slug: programme.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const programme = PROGRAMMES.find((item) => item.slug === slug);
  return programme ? { title: programme.title, description: programme.summary } : { title: "Programme not found" };
}

export default async function ProgrammeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programme = PROGRAMMES.find((item) => item.slug === slug);
  if (!programme) notFound();

  return <main className="min-h-screen bg-background">
    <section className="relative overflow-hidden bg-hero text-white"><div className="grid-pattern-dark pointer-events-none absolute inset-0 opacity-60" /><div className="relative mx-auto max-w-7xl border-x border-white/10 px-6 py-16 sm:px-8 lg:py-24"><Link href="/programs" className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-white/55 transition hover:text-white"><ArrowLeft className="h-3.5 w-3.5" />All programmes</Link><p className="mt-12 font-mono text-[10px] uppercase tracking-[.18em] text-purple-light">{programme.code} · {programme.school}</p><h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-.06em] sm:text-5xl lg:text-6xl">{programme.title}</h1><p className="mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">{programme.summary}</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/admissions" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-foreground">Explore admissions <ArrowUpRight className="h-4 w-4" /></Link><Link href="/contact" className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold">Ask a question</Link></div></div></section>
    <section className="mx-auto max-w-7xl border-x border-b border-border px-6 py-12 sm:px-8 lg:py-16"><div className="grid gap-4 sm:grid-cols-3"><div className="rounded-xl border border-border bg-surface p-5"><Clock3 className="h-5 w-5 text-purple" /><p className="mt-4 font-mono text-[9px] uppercase tracking-[.15em] text-muted">Typical duration</p><p className="mt-1 font-display text-lg font-semibold">{programme.duration}</p></div><div className="rounded-xl border border-border bg-surface p-5"><GraduationCap className="h-5 w-5 text-purple" /><p className="mt-4 font-mono text-[9px] uppercase tracking-[.15em] text-muted">Credit outline</p><p className="mt-1 font-display text-lg font-semibold">{programme.credits} credits</p></div><div className="rounded-xl border border-border bg-surface p-5"><BadgeCheck className="h-5 w-5 text-purple" /><p className="mt-4 font-mono text-[9px] uppercase tracking-[.15em] text-muted">Study format</p><p className="mt-1 font-display text-lg font-semibold">{programme.mode}</p></div></div><div className="mt-12 grid gap-10 lg:grid-cols-[1fr_.7fr]"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-purple">Learning outcomes</p><h2 className="mt-4 font-display text-2xl font-bold tracking-[-.04em]">What you will work towards.</h2><div className="mt-6 space-y-3">{programme.outcomes.map((outcome, index) => <div key={outcome} className="flex gap-4 rounded-xl border border-border bg-surface p-4"><span className="font-mono text-[10px] text-purple">0{index + 1}</span><p className="text-sm leading-6 text-muted">{outcome}</p></div>)}</div></div><aside className="h-fit rounded-2xl bg-[#0b0a0f] p-6 text-white sm:p-7"><p className="font-mono text-[9px] uppercase tracking-[.17em] text-purple-light">Next step</p><h2 className="mt-4 font-display text-xl font-semibold">See where this programme can take you.</h2><p className="mt-3 text-sm leading-6 text-white/50">Programme requirements, curriculum details, entry criteria, and fees must be confirmed by the university before applications open.</p><Link href="/admissions" className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-purple px-5 text-sm font-semibold text-white">Admissions information <ArrowUpRight className="h-4 w-4" /></Link></aside></div></section>
  </main>;
}
