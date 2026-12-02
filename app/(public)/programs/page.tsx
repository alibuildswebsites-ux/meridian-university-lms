import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { ProgrammeExplorer } from "@/components/university/programme-explorer";
import { PROGRAMMES } from "@/lib/university-data";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Programmes", description: "Explore undergraduate, postgraduate, and professional learning pathways at Meridian University." };

export default async function ProgrammesPage() {
  const supabase = await createClient();
  const { data: courses } = await supabase
    .from("courses")
    .select("id, code, title, description, credits, term")
    .eq("status", "published")
    .order("code", { ascending: true });

  return <main className="min-h-screen bg-background">
    <section className="relative overflow-hidden border-b border-border bg-hero text-white"><div className="grid-pattern-dark pointer-events-none absolute inset-0 opacity-60"/><div className="relative mx-auto max-w-7xl border-x border-white/10 px-6 py-16 sm:px-8 lg:py-24"><p className="font-mono text-[10px] uppercase tracking-[.18em] text-purple-light">Academic catalogue · {PROGRAMMES.length} featured pathways</p><h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-.06em] sm:text-5xl lg:text-6xl">Find the subject that <span className="text-purple-light">moves you.</span></h1><p className="mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">Explore academic pathways and current courses. Programme details shown in the featured explorer are illustrative until confirmed by the institution.</p></div></section>
    <ProgrammeExplorer/>
    <section className="mx-auto max-w-7xl border-x border-t border-border px-6 py-14 sm:px-8 lg:py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-purple">Live learning catalogue</p><h2 className="mt-3 font-display text-2xl font-bold tracking-[-.04em]">Published university courses</h2><p className="mt-2 max-w-xl text-xs leading-6 text-muted">This list is connected to the university’s Supabase database. Only courses published by an administrator are displayed.</p></div><span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-2 text-[9px] font-mono uppercase tracking-[.12em] text-muted"><BookOpen className="h-3.5 w-3.5 text-purple"/>{courses?.length ?? 0} courses</span></div>
      {courses?.length ? <div className="mt-7 grid gap-3 md:grid-cols-2 xl:grid-cols-3">{courses.map((course) => <article key={course.id} className="rounded-2xl border border-border bg-white p-5"><div className="flex items-start justify-between gap-3"><span className="rounded-lg bg-purple-soft px-2.5 py-1.5 font-mono text-[9px] text-purple">{course.code}</span><span className="text-[9px] text-muted">{course.credits} credits</span></div><h3 className="mt-5 font-display text-base font-semibold">{course.title}</h3><p className="mt-2 min-h-10 text-[10px] leading-5 text-muted">{course.description || "Course information will be provided by the academic department."}</p><div className="mt-5 flex items-center justify-between border-t border-border pt-4"><span className="text-[9px] text-muted">{course.term || "Term to be announced"}</span><Link href="/login" className="inline-flex items-center gap-1 text-[10px] font-semibold text-purple">Student access <ArrowUpRight className="h-3 w-3"/></Link></div></article>)}</div> : <div className="mt-7 rounded-2xl border border-dashed border-border bg-white px-6 py-12 text-center"><BookOpen className="mx-auto h-6 w-6 text-purple/60"/><h3 className="mt-3 font-display text-sm font-semibold">No live courses have been published</h3><p className="mt-2 text-[10px] leading-5 text-muted">Published courses created through the administrator workspace will automatically appear here.</p></div>}
    </section>
  </main>;
}
