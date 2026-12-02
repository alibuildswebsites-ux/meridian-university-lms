import { PortalPageHeading, StatTile } from "@/components/lms/portal-ui";
import { ADMIN_METRICS } from "@/lib/demo-data/lms";
import { AdminConsole } from "@/components/lms/admin-console";
import { BookOpen, GraduationCap, UsersRound, WalletCards } from "lucide-react";

const ICONS = [UsersRound, GraduationCap, BookOpen, WalletCards];
export default function AdminPage() {
  return <main><PortalPageHeading eyebrow="Workspace / Operations" title="Administration" description="Monitor academic operations, review programme records, and understand the admissions pipeline." action={<span className="rounded-full border border-border bg-white px-3 py-2 font-mono text-[9px] uppercase tracking-[.13em] text-muted">Read-only demo</span>} /><div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{ADMIN_METRICS.map((metric, index) => <StatTile key={metric.label} label={metric.label} value={metric.value} detail={metric.change} icon={ICONS[index]} tone={index === 3 ? "amber" : index === 1 ? "blue" : "purple"} />)}</div><div className="mb-5 rounded-xl border border-purple/15 bg-purple-soft px-4 py-3 text-[10px] leading-5 text-purple">Administrative preview uses fictional sample records. User provisioning, programme publishing, admissions decisions, and audit operations are not enabled.</div><AdminConsole /></main>;
}
