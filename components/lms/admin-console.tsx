"use client";

import { useMemo, useState } from "react";
import { Search, ShieldCheck, UsersRound } from "lucide-react";
import { StatusBadge } from "@/components/lms/portal-ui";

const TABS = ["Users", "Programmes", "Applications"] as const;
const USERS = [
  { name: "Alex Morgan", id: "MU-2026-0148", role: "Student", unit: "School of Computing", status: "Active" },
  { name: "Dr. Elena Park", id: "MU-FAC-0081", role: "Faculty", unit: "School of Computing", status: "Active" },
  { name: "Taylor Bennett", id: "MU-2026-0226", role: "Student", unit: "School of Business", status: "Pending" },
  { name: "Prof. Samuel Reed", id: "MU-FAC-0044", role: "Faculty", unit: "School of Mathematics", status: "Active" },
];
const PROGRAMMES = [
  { name: "Computer Science", code: "BSC-CS", type: "Undergraduate", status: "Published" },
  { name: "Business Administration", code: "BBA", type: "Undergraduate", status: "Published" },
  { name: "Applied Data Science", code: "MSC-DS", type: "Postgraduate", status: "Draft" },
];
const APPLICATIONS = [
  { name: "Jordan Lee", programme: "Computer Science", stage: "In review" },
  { name: "Morgan Hayes", programme: "Business Administration", stage: "Offer issued" },
  { name: "Casey Rivera", programme: "Applied Data Science", stage: "Documents pending" },
];

export function AdminConsole() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Users");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const rows = useMemo(() => {
    const source = tab === "Users" ? USERS : tab === "Programmes" ? PROGRAMMES : APPLICATIONS;
    return source.filter((item) => Object.values(item).join(" ").toLowerCase().includes(query.toLowerCase()));
  }, [tab, query]);
  return <section className="portal-card overflow-hidden"><div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-purple-soft text-purple"><ShieldCheck className="h-4 w-4" /></span><div><h2 className="font-display text-sm font-semibold">University records preview</h2><p className="text-[9px] text-muted">Fictional data · No write access</p></div></div><label className="relative block w-full sm:max-w-xs"><span className="sr-only">Search administrative records</span><Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="portal-input pl-9" placeholder="Search this view" /></label></div><div className="flex gap-1 border-b border-border px-4 pt-3">{TABS.map((item) => <button type="button" key={item} onClick={() => { setTab(item); setSelected(null); }} className={`border-b-2 px-3 py-2.5 text-[10px] font-semibold transition ${tab === item ? "border-purple text-purple" : "border-transparent text-muted hover:text-foreground"}`}>{item}</button>)}</div><div className="portal-table-wrap"><table className="portal-table"><thead><tr>{tab === "Users" ? <><th>Name</th><th>Record ID</th><th>Role</th><th>Unit</th><th>Status</th><th /></> : tab === "Programmes" ? <><th>Programme</th><th>Code</th><th>Level</th><th>Status</th><th /></> : <><th>Applicant</th><th>Programme</th><th>Stage</th><th /></>}</tr></thead><tbody>{rows.map((row) => <tr key={Object.values(row)[0]}>{Object.values(row).map((value, index) => <td key={`${value}-${index}`}>{index === 0 ? <strong className="text-foreground">{value}</strong> : index === Object.values(row).length - 1 && tab !== "Applications" ? <StatusBadge status={value === "Active" ? "Published" : value} /> : value}</td>)}<td><button type="button" onClick={() => setSelected(selected === Object.values(row)[0] ? null : String(Object.values(row)[0]))} className="rounded-md border border-border px-2.5 py-1.5 text-[9px] font-semibold text-muted hover:border-purple/40 hover:text-purple">{selected === Object.values(row)[0] ? "Close" : "Inspect"}</button></td></tr>)}</tbody></table></div>{rows.length === 0 ? <p className="p-8 text-center text-xs text-muted">No records match your search.</p> : null}{selected ? <div className="border-t border-purple/15 bg-purple-soft px-4 py-3 text-[10px] text-purple"><UsersRound className="mr-2 inline h-3.5 w-3.5" />Selected record: <strong>{selected}</strong>. This is a read-only demonstration; edits and privileged actions are intentionally unavailable.</div> : null}</section>;
}
