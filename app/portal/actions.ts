"use server";

import { revalidatePath } from "next/cache";
import { requireRole, requireUserContext } from "@/lib/supabase/access";

function field(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitAssignment(formData: FormData) {
  const context = await requireUserContext();
  const assignmentId = field(formData, "assignmentId");
  const submissionText = field(formData, "submissionText");
  const submissionUrl = field(formData, "submissionUrl");
  if (!assignmentId || (!submissionText && !submissionUrl)) throw new Error("Add a written response or a link before submitting.");

  const { data: assignment, error: assignmentError } = await context.supabase.from("assignments").select("id, course_id, published").eq("id", assignmentId).single();
  if (assignmentError || !assignment?.published) throw new Error("This assignment is not available for submission.");

  const { error } = await context.supabase.from("submissions").upsert({
    assignment_id: assignmentId,
    course_id: assignment.course_id,
    student_id: context.userId,
    submission_text: submissionText,
    submission_url: submissionUrl || null,
    submitted_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }, { onConflict: "assignment_id,student_id" });
  if (error) throw new Error(error.message);
  revalidatePath("/portal/assignments");
}

export async function createCourse(formData: FormData) {
  const context = await requireRole(["admin"]);
  const code = field(formData, "code").toUpperCase();
  const title = field(formData, "title");
  const description = field(formData, "description");
  const term = field(formData, "term");
  const credits = Number(field(formData, "credits") || 0);
  if (!code || !title || !Number.isInteger(credits) || credits < 0 || credits > 60) throw new Error("Enter a course code, title, and valid credit value.");
  const { data: course, error } = await context.supabase.from("courses").insert({ code, title, description, term: term || null, credits, status: "draft", created_by: context.userId }).select("id").single();
  if (error) throw new Error(error.message);
  const { error: membershipError } = await context.supabase.from("course_members").insert({ course_id: course.id, user_id: context.userId, member_role: "instructor", added_by: context.userId });
  if (membershipError) throw new Error(`Course created, but your instructor membership could not be added: ${membershipError.message}`);
  revalidatePath("/portal/admin");
  revalidatePath("/portal/courses");
}

export async function createAssignment(formData: FormData) {
  const context = await requireRole(["faculty", "admin"]);
  const courseId = field(formData, "courseId");
  const title = field(formData, "title");
  const instructions = field(formData, "instructions");
  const dueAt = field(formData, "dueAt");
  const maxScore = Number(field(formData, "maxScore") || 100);
  if (!courseId || !title || !Number.isFinite(maxScore) || maxScore <= 0) throw new Error("Select a course and enter a valid title and maximum score.");
  const { error } = await context.supabase.from("assignments").insert({ course_id: courseId, title, instructions, due_at: dueAt || null, max_score: maxScore, published: true, created_by: context.userId });
  if (error) throw new Error(error.message);
  revalidatePath("/portal/faculty");
  revalidatePath("/portal/assignments");
}

export async function publishCourse(formData: FormData) {
  const context = await requireRole(["admin"]);
  const courseId = field(formData, "courseId");
  if (!courseId) throw new Error("Missing course id.");
  const { error } = await context.supabase.from("courses").update({ status: "published", updated_at: new Date().toISOString() }).eq("id", courseId);
  if (error) throw new Error(error.message);
  revalidatePath("/portal/admin");
  revalidatePath("/portal/courses");
}


export async function addCourseMember(formData: FormData) {
  const context = await requireRole(["admin"]);
  const courseId = field(formData, "courseId");
  const userId = field(formData, "userId");
  const memberRole = field(formData, "memberRole");
  if (!courseId || !userId || !["student", "instructor"].includes(memberRole)) throw new Error("Choose a course, user, and valid membership role.");
  const { error } = await context.supabase.from("course_members").upsert({ course_id: courseId, user_id: userId, member_role: memberRole, added_by: context.userId }, { onConflict: "course_id,user_id" });
  if (error) throw new Error(error.message);
  if (memberRole === "instructor") {
    const { error: roleError } = await context.supabase.from("user_roles").upsert({ user_id: userId, role: "faculty" }, { onConflict: "user_id,role", ignoreDuplicates: true });
    if (roleError) throw new Error(`Course membership saved, but faculty access could not be granted: ${roleError.message}`);
  }
  revalidatePath("/portal/admin");
  revalidatePath("/portal/courses");
}

export async function gradeSubmission(formData: FormData) {
  const context = await requireRole(["faculty", "admin"]);
  const submissionId = field(formData, "submissionId");
  const score = Number(field(formData, "score"));
  const feedback = field(formData, "feedback");
  const published = formData.get("published") === "on";
  if (!submissionId || !Number.isFinite(score) || score < 0) throw new Error("Enter a valid score for the selected submission.");

  const { data: submission, error: submissionError } = await context.supabase.from("submissions").select("assignment_id, course_id, student_id").eq("id", submissionId).single();
  if (submissionError || !submission) throw new Error("The submission could not be found or is outside your course permissions.");
  const { data: assignment, error: assignmentError } = await context.supabase.from("assignments").select("max_score").eq("id", submission.assignment_id).single();
  if (assignmentError || !assignment) throw new Error("The linked assignment could not be found.");
  const maxScore = Number(assignment.max_score);
  if (score > maxScore) throw new Error(`The score cannot exceed ${maxScore}.`);

  const { error } = await context.supabase.from("grade_records").upsert({
    assignment_id: submission.assignment_id,
    course_id: submission.course_id,
    student_id: submission.student_id,
    graded_by: context.userId,
    score,
    max_score: maxScore,
    feedback,
    published,
    graded_at: new Date().toISOString(),
  }, { onConflict: "assignment_id,student_id" });
  if (error) throw new Error(error.message);
  revalidatePath("/portal/faculty");
  revalidatePath("/portal/grades");
}

export async function createAnnouncement(formData: FormData) {
  const context = await requireRole(["faculty", "admin"]);
  const courseId = field(formData, "courseId");
  const title = field(formData, "title");
  const body = field(formData, "body");
  if (!courseId || !title || !body) throw new Error("Select a course and provide an announcement title and message.");
  const { error } = await context.supabase.from("course_announcements").insert({
    course_id: courseId,
    author_id: context.userId,
    title,
    body,
    published_at: new Date().toISOString(),
  });
  if (error) throw new Error(error.message);
  revalidatePath("/portal");
  revalidatePath("/portal/messages");
  revalidatePath("/portal/faculty");
}

export async function createResource(formData: FormData) {
  const context = await requireRole(["faculty", "admin"]);
  const courseId = field(formData, "courseId");
  const title = field(formData, "title");
  const description = field(formData, "description");
  const resourceUrl = field(formData, "resourceUrl");
  if (!courseId || !title || !resourceUrl) throw new Error("Select a course and provide a title and resource URL.");
  let parsed: URL;
  try { parsed = new URL(resourceUrl); } catch { throw new Error("Enter a valid HTTPS resource URL."); }
  if (parsed.protocol !== "https:") throw new Error("Only HTTPS resource links are allowed.");
  const { error } = await context.supabase.from("learning_resources").insert({
    course_id: courseId,
    title,
    description,
    resource_type: "link",
    resource_url: parsed.toString(),
    created_by: context.userId,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/portal/resources");
  revalidatePath("/portal/faculty");
}

export async function createAcademicEvent(formData: FormData) {
  const context = await requireRole(["faculty", "admin"]);
  const courseId = field(formData, "courseId");
  const title = field(formData, "title");
  const description = field(formData, "description");
  const startsAt = field(formData, "startsAt");
  const endsAt = field(formData, "endsAt");
  const location = field(formData, "location");
  if (!courseId || !title || !startsAt || Number.isNaN(Date.parse(startsAt))) throw new Error("Select a course and enter a valid event title and start time.");
  if (endsAt && (Number.isNaN(Date.parse(endsAt)) || Date.parse(endsAt) < Date.parse(startsAt))) throw new Error("The event end time must be later than its start time.");
  const { error } = await context.supabase.from("academic_events").insert({
    course_id: courseId,
    title,
    description,
    starts_at: new Date(startsAt).toISOString(),
    ends_at: endsAt ? new Date(endsAt).toISOString() : null,
    location: location || null,
    event_type: "class",
    created_by: context.userId,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/portal/calendar");
  revalidatePath("/portal");
  revalidatePath("/portal/faculty");
}
