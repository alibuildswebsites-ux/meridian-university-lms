import Link from "next/link";
import { ArrowUpRight, ArrowRight, FlaskConical, Globe2, Lightbulb, UsersRound } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ProgrammeCard } from "@/components/university/programme-card";
import { ACADEMIC_AREAS, PROGRAMMES, UNIVERSITY_EVENTS } from "@/lib/university-data";

export function HomeOverview() {
  return <main>
    <section aria-labelledby="programmes-heading" className="bg-background">
      <div className="mx-auto max-w-7xl border-x border-b border-border">
        <div className="flex flex-col gap-6 border-b border-border px-6 py-12 sm:px-8 sm:py-14 lg:flex-row lg:items-end lg:justify-between">
          <Reveal><div><p className="mb-3 font-mono text-[10px] uppercase tracking-[.18em] text-purple">Find your direction</p><h2 id="programmes-heading" className="font-display text-3xl font-bold tracking-[-.05em] sm:text-4xl">Study with <span className="text-purple">purpose.</span></h2><p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-[15px]">Choose a path that connects what you want to understand with what you want to change.</p></div></Reveal>
          <Reveal delay={.1}><Link href="/programs" className="inline-flex items-center gap-2 text-sm font-semibold text-purple">View all programmes <ArrowUpRight className="h-4 w-4" /></Link></Reveal>
        </div>
        <div className="grid border-l border-border sm:grid-cols-2 lg:grid-cols-3">{PROGRAMMES.slice(0, 3).map((programme) => <ProgrammeCard key={programme.slug} programme={programme} />)}</div>
      </div>
    </section>

    <section aria-labelledby="areas-heading" className="relative overflow-hidden bg-hero text-white">
      <div className="grid-pattern-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-purple/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl border-x border-white/10">
        <div className="grid gap-8 border-b border-white/10 px-6 py-12 sm:px-8 sm:py-14 lg:grid-cols-[1fr_.8fr] lg:items-end"><Reveal><div><p className="mb-3 font-mono text-[10px] uppercase tracking-[.18em] text-purple-light">Think across disciplines</p><h2 id="areas-heading" className="font-display text-3xl font-bold tracking-[-.05em] sm:text-4xl">A wider field of <span className="text-purple-light">possibility.</span></h2></div></Reveal><Reveal delay={.1}><p className="max-w-xl text-sm leading-7 text-white/55">The most meaningful questions rarely fit inside one subject. Find your home in a school, then follow your curiosity across the university.</p></Reveal></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">{ACADEMIC_AREAS.map((area, index) => <Reveal key={area.code} delay={(index % 3) * .04}><article className="group min-h-48 border-r border-b border-white/10 p-6 transition-colors hover:bg-white/[.035] sm:p-7"><div className="flex items-center justify-between"><span className="font-mono text-[10px] text-purple-light/80">{area.code} / AREA</span><ArrowUpRight className="h-4 w-4 text-white/25 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-purple-light" /></div><h3 className="mt-8 font-display text-lg font-semibold tracking-[-.02em]">{area.title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-white/45">{area.description}</p></article></Reveal>)}</div>
      </div>
    </section>

    <section aria-labelledby="experience-heading" className="bg-background">
      <div className="mx-auto max-w-7xl border-x border-b border-border">
        <div className="grid gap-8 px-6 py-14 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-16 lg:py-20">
          <Reveal><div><p className="mb-3 font-mono text-[10px] uppercase tracking-[.18em] text-purple">Beyond the lecture hall</p><h2 id="experience-heading" className="font-display text-3xl font-bold leading-[1.06] tracking-[-.05em] sm:text-4xl">A university is a place to <span className="text-purple">make things happen.</span></h2><p className="mt-5 max-w-lg text-sm leading-7 text-muted">Learn through discussion, experimentation, collaboration, and the freedom to test ideas. The work you do here should matter beyond the classroom.</p><Link href="/campus" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-purple">Explore campus life <ArrowRight className="h-4 w-4" /></Link></div></Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {[{ icon: FlaskConical, title: "Research in practice", text: "Move from questions to evidence through guided exploration." }, { icon: UsersRound, title: "People who challenge you", text: "Learn in teams, build networks, and make room for new perspectives." }, { icon: Lightbulb, title: "Space to experiment", text: "Develop ideas through studios, projects, and iterative work." }, { icon: Globe2, title: "A wider outlook", text: "Connect local questions to global conversations and contexts." }].map((item, index) => <Reveal key={item.title} delay={index * .05}><article className="min-h-40 rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-[0_15px_35px_-28px_rgba(35,25,75,.5)]"><span className="grid h-10 w-10 place-items-center rounded-xl bg-purple-soft text-purple"><item.icon className="h-5 w-5" /></span><h3 className="mt-5 font-display text-sm font-semibold">{item.title}</h3><p className="mt-2 text-xs leading-5 text-muted">{item.text}</p></article></Reveal>)}
          </div>
        </div>
      </div>
    </section>

    <section aria-labelledby="events-heading" className="bg-surface-2">
      <div className="mx-auto max-w-7xl border-x border-b border-border">
        <div className="flex flex-col gap-5 px-6 py-12 sm:px-8 sm:py-14 md:flex-row md:items-end md:justify-between"><Reveal><div><p className="mb-3 font-mono text-[10px] uppercase tracking-[.18em] text-purple">What&apos;s happening</p><h2 id="events-heading" className="font-display text-3xl font-bold tracking-[-.05em] sm:text-4xl">Stay in the <span className="text-purple">conversation.</span></h2></div></Reveal><Reveal delay={.1}><span className="text-xs text-muted">Illustrative event schedule · confirm dates before publication</span></Reveal></div>
        <div className="grid border-t border-border md:grid-cols-3">{UNIVERSITY_EVENTS.map((event) => <Reveal key={event.title}><article className="flex gap-5 border-r border-b border-border bg-background p-6"><div className="w-14 shrink-0 border-r border-border pr-4 text-center"><p className="font-display text-2xl font-bold tracking-[-.04em]">{event.date}</p><p className="font-mono text-[9px] tracking-[.16em] text-purple">{event.month}</p></div><div><p className="font-mono text-[9px] uppercase tracking-[.14em] text-purple">{event.category}</p><h3 className="mt-2 font-display text-sm font-semibold">{event.title}</h3><p className="mt-2 text-xs text-muted">{event.time}</p></div></article></Reveal>)}</div>
      </div>
    </section>

    <section className="bg-background"><div className="mx-auto max-w-7xl border-x border-b border-border"><div className="flex flex-col items-center px-6 py-16 text-center sm:px-8 sm:py-20"><Reveal><p className="font-mono text-[10px] uppercase tracking-[.18em] text-purple">Your next chapter starts here</p><h2 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-[1.04] tracking-[-.055em] sm:text-5xl">Bring your ambition. <span className="text-purple">We&apos;ll make room for it.</span></h2><p className="mt-5 max-w-2xl text-sm leading-7 text-muted">Explore a programme, understand the admissions journey, and take the next step with confidence.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/admissions" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-purple px-6 text-sm font-semibold text-white hover:bg-[#4f3aae]">Explore admissions <ArrowUpRight className="h-4 w-4" /></Link><Link href="/login" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-semibold hover:border-purple/50">Open learning portal <ArrowUpRight className="h-4 w-4" /></Link></div></Reveal></div></div></section>
  </main>;
}
