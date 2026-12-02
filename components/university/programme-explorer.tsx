"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProgrammeCard } from "@/components/university/programme-card";
import { PROGRAMMES } from "@/lib/university-data";

const LEVELS = ["All levels", "Undergraduate", "Postgraduate", "Professional"] as const;

export function ProgrammeExplorer() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("All levels");
  const programmes = useMemo(() => PROGRAMMES.filter((item) => {
    const matchesLevel = level === "All levels" || item.level === level;
    const searchable = `${item.title} ${item.code} ${item.school} ${item.summary}`.toLowerCase();
    return matchesLevel && searchable.includes(query.trim().toLowerCase());
  }), [query, level]);

  return <section className="mx-auto max-w-7xl border-x border-border px-6 py-10 sm:px-8 lg:py-14">
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <label className="relative block w-full sm:max-w-md"><span className="sr-only">Search programmes</span><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" /><input className="portal-input pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by programme, code, or school" /></label>
      <div className="flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-1.5 pr-1 font-mono text-[9px] uppercase tracking-[.13em] text-muted"><SlidersHorizontal className="h-3.5 w-3.5" />Level</span>{LEVELS.map((item) => <button key={item} type="button" onClick={() => setLevel(item)} className={`rounded-full border px-3 py-2 text-[11px] font-medium transition ${level === item ? "border-purple bg-purple text-white" : "border-border text-muted hover:border-purple/40 hover:text-foreground"}`}>{item}</button>)}</div>
    </div>
    <div className="mt-8 flex items-center justify-between"><p className="font-mono text-[10px] uppercase tracking-[.15em] text-muted">Showing {programmes.length} of {PROGRAMMES.length} programmes</p><p className="hidden text-xs text-muted sm:block">Select a programme to view the outline</p></div>
    {programmes.length ? <div className="mt-4 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">{programmes.map((programme) => <ProgrammeCard key={programme.slug} programme={programme} />)}</div> : <div className="mt-4 rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center"><p className="font-display text-lg font-semibold">No programmes match that search.</p><p className="mt-2 text-sm text-muted">Try another keyword or choose a different level.</p><button type="button" onClick={() => { setQuery(""); setLevel("All levels"); }} className="mt-5 rounded-full bg-purple px-4 py-2 text-xs font-semibold text-white">Clear filters</button></div>}
  </section>;
}
