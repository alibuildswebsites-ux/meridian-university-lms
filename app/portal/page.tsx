import Link from "next/link";
import { ArrowUpRight, BookOpen, CalendarDays, ClipboardList, GraduationCap, Library, MessageSquare } from "lucide-react";
import { PortalPageHeading } from "@/components/lms/portal-ui";
import { requireUserContext } from "@/lib/supabase/access";
import type { AnnouncementRecord, AcademicEventRecord, AssignmentRecord, CourseMemberRecord } from "@/lib/supabase/types";

export default async function PortalHome() {
  const context = await requireUserContext();
  const { supabase, userId, role } = context;
  const [{ data: memberships }, { data: upcoming }, { data: grades }, { data: announcements }, { data: events }] = await Promise.all([
    supabase.from("course_members").select("course_id, member_role, courses(id, code, title, credits, term)").eq("user_id", userId),
    supabase.from("assignments").select("id, title, due_at, max_score, courses(code, title)").eq("published", true).order("due_at", { ascending: true }).limit(5),
    supabase.from("grade_records").select("id, score, max_score, courses(code, title)").eq("student_id", userId).eq("published", true).limit(5),
    supabase.from("course_announcements").select("id, title, body, published_at, courses(code, title)").not("published_at", "is", null).order("published_at", { ascending: false }).limit(4),
    supabase.from("academic_events").select("id, title, starts_at, location, event_type").gte("starts_at", new Date().toISOString()).order("starts_at", { ascending: true }).limit(4),
  ]);
  const courseRows = ((memberships ?? []) as unknown as CourseMemberRecord[]).map((member) => member.courses).filter((course): course is NonNullable<typeof course> => Boolean(course));
  const dueRows = (upcoming ?? []) as unknown as AssignmentRecord[];
  const greeting = context.profile?.full_name?.split(" ")[0] || "there";

  return <main>
    <PortalPageHeading eyebrow="Learning / Overview" title={`Welcome back, ${greeting}.`} description="Your academic activity, learning deadlines, and course updates in one connected workspace." action={<span className="rounded-full border border-border bg-white px-3 py-2 font-mono text-[9px] uppercase tracking-[.13em] text-muted">{role} account</span>}/>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {[{ label: "My courses", value: courseRows.length, icon: BookOpen, href: "/portal/courses" }, { label: "Upcoming assignments", value: dueRows.length, icon: ClipboardList, href: "/portal/assignments" }, { label: "Published grades", value: grades?.length ?? 0, icon: GraduationCap, href: "/portal/grades" }, { label: "Learning resources", value: "View", icon: Library, href: "/portal/resources" }].map((item) => <Link key={item.label} href={item.href} className="portal-card group p-4 transition hover:-translate-y-0.5 hover:border-purple/30"><div className="flex items-center justify-between"><span className="grid h-9 w-9 place-items-center rounded-xl bg-purple-soft text-purple"><item.icon className="h-4 w-4"/></span><ArrowUpRight className="h-4 w-4 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-purple"/></div><p className="mt-5 font-display text-2xl font-bold">{item.value}</p><p className="mt-1 text-[10px] text-muted">{item.label}</p></Link>)}
    </div>
    <div className="mt-6 grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
      <section><div className="mb-3 flex items-center justify-between"><h2 className="font-display text-sm font-semibold">My courses</h2><Link href="/portal/courses" className="text-[10px] font-semibold text-purple">View courses <ArrowUpRight className="ml-1 inline h-3 w-3"/></Link></div><div className="space-y-3">{courseRows.slice(0, 4).map((course) => <article key={course.id} className="portal-card flex items-center gap-3 p-4"><span className="grid h-10 w-10 place-items-center rounded-xl bg-purple-soft text-purple"><BookOpen className="h-4 w-4"/></span><div className="min-w-0 flex-1"><p className="font-mono text-[9px] text-purple">{course.code}</p><h3 className="mt-1 truncate text-xs font-semibold">{course.title}</h3><p className="mt-1 text-[9px] text-muted">{course.credits} credits {course.term ? `· ${course.term}` : ""}</p></div></article>)}{courseRows.length === 0 ? <EmptyState title="No courses assigned yet" text="Your courses will appear here once an administrator or instructor enrols your account."/> : null}</div></section>
      <section><div className="mb-3 flex items-center justify-between"><h2 className="font-display text-sm font-semibold">Upcoming assignments</h2><Link href="/portal/assignments" className="text-[10px] font-semibold text-purple">View all <ArrowUpRight className="ml-1 inline h-3 w-3"/></Link></div><div className="portal-card divide-y divide-border">{dueRows.map((assignment) => <article key={assignment.id} className="flex items-start gap-3 p-4"><span className="grid h-9 w-9 place-items-center rounded-lg bg-purple-soft text-purple"><ClipboardList className="h-4 w-4"/></span><div className="min-w-0 flex-1"><h3 className="text-xs font-semibold">{assignment.title}</h3><p className="mt-1 text-[9px] text-muted">{assignment.courses?.code ?? "Course"} · {assignment.max_score} points</p><p className="mt-1 text-[9px] text-muted">{assignment.due_at ? new Date(assignment.due_at).toLocaleString() : "No deadline"}</p></div></article>)}{dueRows.length === 0 ? <EmptyState title="Nothing due yet" text="Published assessments for your enrolled courses will show here."/> : null}</div></section>
    </div>
    <div className="mt-5 grid gap-5 xl:grid-cols-2">
      <section className="portal-card p-5"><div className="flex items-center gap-2"><MessageSquare className="h-4 w-4 text-purple"/><h2 className="font-display text-sm font-semibold">Course announcements</h2></div><div className="mt-4 space-y-4">{((announcements ?? []) as unknown as AnnouncementRecord[]).map((item) => <article key={item.id} className="border-t border-border pt-3"><p className="text-xs font-semibold">{item.title}</p><p className="mt-1 text-[10px] leading-5 text-muted">{item.body}</p><p className="mt-2 font-mono text-[8px] uppercase tracking-[.12em] text-purple">{item.courses?.code ?? "Course"} · {item.published_at ? new Date(item.published_at).toLocaleDateString() : ""}</p></article>)}{(announcements ?? []).length === 0 ? <p className="border-t border-border pt-4 text-[10px] text-muted">No published announcements for your courses.</p> : null}</div></section>
      <section className="portal-card p-5"><div className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-purple"/><h2 className="font-display text-sm font-semibold">Upcoming academic events</h2></div><div className="mt-4 space-y-3">{((events ?? []) as unknown as AcademicEventRecord[]).map((event) => <article key={event.id} className="flex gap-3 border-t border-border pt-3"><div className="w-14 shrink-0"><p className="font-mono text-[9px] text-purple">{new Date(event.starts_at).toLocaleDateString()}</p><p className="mt-1 text-[9px] text-muted">{new Date(event.starts_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p></div><div><p className="text-xs font-semibold">{event.title}</p><p className="mt-1 text-[9px] text-muted">{event.location || event.event_type}</p></div></article>)}{(events ?? []).length === 0 ? <p className="border-t border-border pt-4 text-[10px] text-muted">There are no upcoming events on your calendar yet.</p> : null}</div></section>
    </div>
  </main>;
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="rounded-2xl border border-dashed border-border bg-white px-5 py-10 text-center"><p className="font-display text-sm font-semibold">{title}</p><p className="mx-auto mt-2 max-w-sm text-[10px] leading-5 text-muted">{text}</p></div>;
}
