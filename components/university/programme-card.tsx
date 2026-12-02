import Link from "next/link";
import { ArrowUpRight, Clock3, GraduationCap } from "lucide-react";
import type { Programme } from "@/lib/university-data";

export function ProgrammeCard({ programme }: { programme: Programme }) {
  return <article className="group flex min-h-[270px] flex-col border-r border-b border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_-30px_rgba(35,25,75,.45)] sm:p-7">
    <div className="flex items-center justify-between gap-3"><span className="font-mono text-[10px] uppercase tracking-[.16em] text-purple">{programme.code}</span><span className="rounded-full border border-border px-2.5 py-1 text-[10px] text-muted">{programme.level}</span></div>
    <h3 className="mt-7 font-display text-xl font-semibold tracking-[-.035em]">{programme.title}</h3>
    <p className="mt-1 text-xs text-muted">{programme.school}</p>
    <p className="mt-4 flex-1 text-sm leading-6 text-muted">{programme.summary}</p>
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-[11px] text-muted"><span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5 text-purple" />{programme.duration}</span><span className="inline-flex items-center gap-1.5"><GraduationCap className="h-3.5 w-3.5 text-purple" />{programme.credits} credits</span></div>
    <Link href={`/programs/${programme.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-purple">Explore programme <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
  </article>;
}
