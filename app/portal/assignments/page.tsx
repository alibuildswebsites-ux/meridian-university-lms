import { ClipboardList } from "lucide-react";
import { AssignmentBoard } from "@/components/lms/assignment-board";
import { PortalPageHeading } from "@/components/lms/portal-ui";

export default function AssignmentsPage() {
  return <main><PortalPageHeading eyebrow="Learning / Assessments" title="Assignments" description="Track upcoming work, review submission states, and keep your next deadlines visible." action={<span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-2 text-[10px] text-muted"><ClipboardList className="h-3.5 w-3.5 text-purple" />5 sample items</span>} /><AssignmentBoard /></main>;
}
