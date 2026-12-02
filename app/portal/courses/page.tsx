import { BookOpen, GraduationCap } from "lucide-react";
import { PortalPageHeading } from "@/components/lms/portal-ui";
import { requireUserContext } from "@/lib/supabase/access";
import type { CourseMemberRecord } from "@/lib/supabase/types";

export default async function CoursesPage() {
  const { supabase, userId } = await requireUserContext();
  const { data: memberships, error } = await supabase.from("course_members").select("id, member_role, joined_at, courses(id, code, title, description, credits, term, status)").eq("user_id", userId).order("joined_at", { ascending: false });
  const courses = ((memberships ?? []) as unknown as CourseMemberRecord[]).map((item) => item.courses ? ({ ...item.courses, memberRole: item.member_role, joinedAt: item.joined_at }) : null).filter((course): course is NonNullable<typeof course> & { memberRole: string; joinedAt?: string } => Boolean(course));
  return <main><PortalPageHeading eyebrow="Learning / My courses" title="Your courses" description="Courses and modules assigned to your university account." action={<span className="rounded-full border border-border bg-white px-3 py-2 font-mono text-[9px] uppercase tracking-[.13em] text-muted">{courses.length} enrolled</span>}/>
    {error ? <ErrorNotice message={error.message}/> : null}
    <div className="mb-5 flex items-center gap-2 text-[10px] text-muted"><BookOpen className="h-4 w-4 text-purple"/>{courses.length} active course enrolments</div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{courses.map((course) => <article key={course.id} className="portal-card flex min-h-[235px] flex-col p-5"><div className="flex items-start justify-between"><span className="rounded-lg bg-purple-soft px-2.5 py-1.5 font-mono text-[9px] text-purple">{course.code}</span><span className="font-mono text-[9px] capitalize text-muted">{course.status}</span></div><h2 className="mt-5 font-display text-lg font-semibold tracking-[-.03em]">{course.title}</h2><p className="mt-2 flex-1 text-[11px] leading-5 text-muted">{course.description || "Course information will be added by the teaching team."}</p><div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-[10px] text-muted"><span className="inline-flex items-center gap-1.5"><GraduationCap className="h-3.5 w-3.5 text-purple"/>{course.credits} credits · {course.term || "Term not set"}</span><span className="capitalize">{course.memberRole}</span></div></article>)}</div>
    {!error && courses.length === 0 ? <EmptyState/> : null}
  </main>;
}

function EmptyState() { return <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center"><BookOpen className="mx-auto h-7 w-7 text-purple/60"/><h2 className="mt-4 font-display text-base font-semibold">No course enrolments yet</h2><p className="mx-auto mt-2 max-w-md text-xs leading-6 text-muted">When your department enrols you in a module, it will appear here. Published course catalogues are visible on the public programmes page.</p></div>; }
function ErrorNotice({ message }: { message: string }) { return <p className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">{message}</p>; }
