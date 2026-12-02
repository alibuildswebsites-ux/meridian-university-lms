"use client";

import { useMemo, useState } from "react";
import { BookOpen, FileText, Search, SlidersHorizontal } from "lucide-react";
import { DEMO_RESOURCES } from "@/lib/demo-data/lms";

export function ResourceLibrary() {
  const [query, setQuery] = useState("");
  const [course, setCourse] = useState("All courses");
  const [opened, setOpened] = useState<string | null>(null);
  const resources = useMemo(() => DEMO_RESOURCES.filter((item) => (course === "All courses" || item.course === course) && `${item.title} ${item.course} ${item.type}`.toLowerCase().includes(query.toLowerCase())), [course, query]);
  return <>
    <div className="portal-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"><label className="relative block w-full sm:max-w-sm"><span className="sr-only">Search resources</span><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" /><input className="portal-input pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search learning resources" /></label><label className="flex items-center gap-2 text-[10px] text-muted"><SlidersHorizontal className="h-3.5 w-3.5" /><span className="sr-only">Filter by course</span><select className="portal-input min-w-40" value={course} onChange={(event) => setCourse(event.target.value)}><option>All courses</option>{[...new Set(DEMO_RESOURCES.map((item) => item.course))].map((item) => <option key={item}>{item}</option>)}</select></label></div>
    <div className="mt-5 grid gap-3 md:grid-cols-2">{resources.map((resource) => <article key={resource.title} className="portal-card p-4"><div className="flex gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple-soft text-purple"><FileText className="h-4 w-4" /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="font-mono text-[9px] text-purple">{resource.course}</span><span className="text-[9px] text-muted">{resource.type}</span></div><h2 className="mt-1 text-xs font-semibold">{resource.title}</h2><p className="mt-2 text-[9px] text-muted">{resource.size} · Updated {resource.updated}</p></div></div><button type="button" onClick={() => setOpened(opened === resource.title ? null : resource.title)} className="mt-4 flex w-full items-center justify-between border-t border-border pt-3 text-[10px] font-semibold text-purple"><span>{opened === resource.title ? "Hide details" : "View resource details"}</span><BookOpen className="h-3.5 w-3.5" /></button>{opened === resource.title ? <div className="mt-3 rounded-lg bg-surface-2 p-3 text-[10px] leading-5 text-muted">This resource is part of the {resource.course} sample course library. Secure file storage and download permissions are not connected in this prototype.</div> : null}</article>)}{resources.length === 0 ? <div className="rounded-xl border border-dashed border-border bg-white p-10 text-center md:col-span-2"><p className="text-sm font-semibold">No resources match</p><p className="mt-2 text-xs text-muted">Try another course or search term.</p></div> : null}</div>
  </>;
}
