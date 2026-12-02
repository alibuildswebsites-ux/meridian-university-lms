"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, FileUp, Search } from "lucide-react";
import { DEMO_ASSIGNMENTS } from "@/lib/demo-data/lms";
import { StatusBadge } from "@/components/lms/portal-ui";

const FILTERS = ["All", "To do", "Submitted", "Graded", "Overdue"] as const;
type Assignment = (typeof DEMO_ASSIGNMENTS)[number];

export function AssignmentBoard() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Assignment[]>([...DEMO_ASSIGNMENTS]);
  const filtered = useMemo(() => items.filter((item) => (filter === "All" || item.status === filter) && `${item.title} ${item.course} ${item.type}`.toLowerCase().includes(query.toLowerCase())), [items, filter, query]);
  const submit = (id: string) => setItems((current) => current.map((item) => item.id === id ? { ...item, status: "Submitted" as const, due: "Submitted just now" } : item));

  return <div>
    <div className="portal-card p-4"><div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><label className="relative block w-full lg:max-w-sm"><span className="sr-only">Search assignments</span><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="portal-input pl-10" placeholder="Search assignments or course" /></label><div className="flex flex-wrap gap-1.5">{FILTERS.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} className={`rounded-full px-3 py-2 text-[10px] font-semibold transition ${filter === item ? "bg-[#191421] text-white" : "border border-border bg-white text-muted hover:border-purple/40 hover:text-purple"}`}>{item}</button>)}</div></div></div>
    <div className="mt-5 space-y-3">{filtered.map((item) => <article key={item.id} className="portal-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple-soft text-purple"><FileUp className="h-4 w-4" /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="font-mono text-[9px] text-purple">{item.course}</span><span className="text-[9px] text-muted">{item.type} · {item.points}</span></div><h2 className="mt-1 text-xs font-semibold">{item.title}</h2><p className="mt-1 text-[10px] text-muted">{item.due}</p></div><div className="flex items-center gap-3"><StatusBadge status={item.status} />{item.status === "To do" || item.status === "Overdue" ? <button type="button" onClick={() => submit(item.id)} className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-purple px-3 text-[10px] font-semibold text-white transition hover:bg-[#4f3aae]"><CheckCircle2 className="h-3.5 w-3.5" />Mark submitted</button> : <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-700"><CheckCircle2 className="h-4 w-4" /></span>}</div></article>)}{filtered.length === 0 ? <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center"><p className="font-display text-sm font-semibold">No assignments found</p><p className="mt-2 text-xs text-muted">Change the filter or search for another course.</p></div> : null}</div>
    <p className="mt-4 flex items-center gap-2 text-[10px] leading-5 text-muted"><ArrowUpRight className="h-3.5 w-3.5 text-purple" />Mark submitted updates this local preview only. File upload and persistent submission storage are not connected.</p>
  </div>;
}
