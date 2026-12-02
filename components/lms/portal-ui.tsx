import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export function PortalPageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="portal-kicker text-purple">{eyebrow}</p><h1 className="mt-2 font-display text-2xl font-bold tracking-[-.05em] sm:text-3xl">{title}</h1><p className="mt-2 max-w-2xl text-xs leading-6 text-muted sm:text-sm">{description}</p></div>{action}</div>;
}

export function StatTile({ label, value, detail, icon: Icon, tone = "purple" }: { label: string; value: string; detail: string; icon: LucideIcon; tone?: "purple" | "green" | "amber" | "blue" }) {
  const tones = { purple: "bg-purple-soft text-purple", green: "bg-emerald-50 text-emerald-700", amber: "bg-amber-50 text-amber-700", blue: "bg-blue-50 text-blue-700" };
  return <article className="portal-card p-4 sm:p-5"><div className="flex items-start justify-between gap-3"><div><p className="text-[11px] font-medium text-muted">{label}</p><p className="mt-2 font-display text-2xl font-bold tracking-[-.05em]">{value}</p><p className="mt-1 text-[10px] text-muted">{detail}</p></div><span className={`grid h-9 w-9 place-items-center rounded-xl ${tones[tone]}`}><Icon className="h-4 w-4" /></span></div></article>;
}

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = { "To do": "border-amber-200 bg-amber-50 text-amber-700", Submitted: "border-blue-200 bg-blue-50 text-blue-700", Graded: "border-emerald-200 bg-emerald-50 text-emerald-700", Overdue: "border-rose-200 bg-rose-50 text-rose-700", Draft: "border-slate-200 bg-slate-50 text-slate-600", Published: "border-emerald-200 bg-emerald-50 text-emerald-700" };
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[9px] font-semibold ${styles[status] ?? "border-border bg-surface-2 text-muted"}`}>{status}</span>;
}

export function ProgressBar({ value }: { value: number }) {
  return <div className="h-1.5 overflow-hidden rounded-full bg-[#eeedf2]"><div className="h-full rounded-full bg-purple transition-all" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></div>;
}
