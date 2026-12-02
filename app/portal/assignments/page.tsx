import { ClipboardList, ExternalLink } from "lucide-react";
import { PortalPageHeading } from "@/components/lms/portal-ui";
import { requireUserContext } from "@/lib/supabase/access";
import { submitAssignment } from "@/app/portal/actions";
import type { AssignmentRecord, SubmissionRecord } from "@/lib/supabase/types";

export default async function AssignmentsPage() {
  const context = await requireUserContext();
  const [{ data: assignments, error }, { data: submissions }] = await Promise.all([
    context.supabase.from("assignments").select("id, course_id, title, instructions, due_at, max_score, courses(code, title)").eq("published", true).order("due_at", { ascending: true }),
    context.supabase.from("submissions").select("id, assignment_id, submission_text, submission_url, submitted_at").eq("student_id", context.userId),
  ]);
  const assignmentRows = (assignments ?? []) as unknown as AssignmentRecord[];
  const submissionRows = (submissions ?? []) as unknown as SubmissionRecord[];
  const submitted = new Map(submissionRows.map((item) => [item.assignment_id, item]));
  return <main><PortalPageHeading eyebrow="Learning / Assessments" title="Assignments" description="Review assessment instructions, deadlines, and your saved submissions." action={<span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-2 text-[10px] text-muted"><ClipboardList className="h-3.5 w-3.5 text-purple"/>{assignments?.length ?? 0} published</span>}/>
    {error ? <ErrorNotice message={error.message}/> : null}
    <div className="space-y-3">{assignmentRows.map((item) => { const submission = submitted.get(item.id); return <article key={item.id} className="portal-card p-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-start"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple-soft text-purple"><ClipboardList className="h-4 w-4"/></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="font-mono text-[9px] text-purple">{item.courses?.code ?? "Course"}</span><span className="text-[9px] text-muted">{item.max_score} points</span></div><h2 className="mt-1 font-display text-base font-semibold">{item.title}</h2><p className="mt-2 whitespace-pre-line text-[11px] leading-6 text-muted">{item.instructions || "No additional instructions were provided."}</p><p className="mt-2 text-[10px] text-muted">Due: {item.due_at ? new Date(item.due_at).toLocaleString() : "No deadline"}</p></div><span className={`rounded-full px-3 py-1.5 text-[9px] font-semibold ${submission ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>{submission ? "Submitted" : "Not submitted"}</span></div>
      <form action={submitAssignment} className="mt-5 grid gap-3 border-t border-border pt-4"><input type="hidden" name="assignmentId" value={item.id}/><label className="block text-[10px] font-semibold">Written response<textarea name="submissionText" rows={3} defaultValue={submission?.submission_text ?? ""} className="portal-input mt-2 resize-y" placeholder="Write your response or submission notes…"/></label><label className="block text-[10px] font-semibold">External submission link <span className="font-normal text-muted">(optional)</span><input type="url" name="submissionUrl" defaultValue={submission?.submission_url ?? ""} className="portal-input mt-2" placeholder="https://…"/></label><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-[9px] text-muted">{submission?.submitted_at ? `Last saved ${new Date(submission.submitted_at).toLocaleString()}` : "Your submission is saved to your authenticated account."}</p><button type="submit" className="inline-flex h-10 items-center gap-2 rounded-lg bg-purple px-4 text-[10px] font-semibold text-white transition hover:bg-[#4f3aae]">{submission ? "Update submission" : "Submit work"}</button></div></form>
      {submission?.submission_url ? <a href={submission.submission_url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-[10px] text-purple">Open saved link <ExternalLink className="h-3 w-3"/></a> : null}
    </article>; })}</div>
    {!error && (assignments ?? []).length === 0 ? <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center"><h2 className="font-display text-base font-semibold">No published assignments</h2><p className="mx-auto mt-2 max-w-md text-xs leading-6 text-muted">Published assessments for your enrolled courses will appear here.</p></div> : null}
  </main>;
}
function ErrorNotice({ message }: { message: string }) { return <p className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">{message}</p>; }
