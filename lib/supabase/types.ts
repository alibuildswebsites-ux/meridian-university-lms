export type CourseRecord = {
  id: string;
  code: string;
  title: string;
  description?: string;
  credits: number;
  term: string | null;
  status?: string;
};

export type CourseMemberRecord = {
  course_id: string;
  member_role: string;
  joined_at?: string;
  courses: CourseRecord | null;
};

export type AssignmentRecord = {
  id: string;
  course_id?: string;
  title: string;
  instructions?: string;
  due_at: string | null;
  max_score: number;
  published?: boolean;
  courses: Pick<CourseRecord, "code" | "title"> | null;
};

export type SubmissionRecord = {
  id: string;
  assignment_id: string;
  student_id: string;
  course_id?: string;
  submission_text?: string;
  submission_url?: string | null;
  submitted_at: string;
  assignments?: { title: string; courses: Pick<CourseRecord, "code"> | null } | null;
};

export type GradeRecord = {
  id: string;
  score: number;
  max_score: number;
  feedback: string;
  graded_at: string;
  courses: Pick<CourseRecord, "code" | "title"> | null;
  assignments: { title: string } | null;
};

export type AcademicEventRecord = {
  id: string;
  title: string;
  description: string;
  starts_at: string;
  ends_at: string | null;
  location: string | null;
  event_type: string;
  courses: Pick<CourseRecord, "code" | "title"> | null;
};

export type AnnouncementRecord = {
  id: string;
  title: string;
  body: string;
  published_at: string | null;
  courses: Pick<CourseRecord, "code" | "title"> | null;
};

export type ResourceRecord = {
  id: string;
  title: string;
  description: string;
  resource_type: string;
  resource_url: string | null;
  storage_path: string | null;
  courses: Pick<CourseRecord, "code" | "title"> | null;
};

export type MessageRecord = {
  id: string;
  sender_id: string;
  recipient_id: string;
  subject: string;
  body: string;
  is_read: boolean;
  sent_at: string;
};

export type CourseAdminRecord = Pick<CourseRecord, "id" | "code" | "title" | "status" | "credits" | "term">;
export type ProfileAdminRecord = { id: string; full_name: string; programme: string | null };

export type FacultySubmissionRecord = {
  id: string;
  assignment_id: string;
  student_id: string;
  submitted_at: string;
  assignments: { title: string; courses: Pick<CourseRecord, "code"> | null } | null;
};

export type FacultyGradeRecord = {
  id: string;
  assignment_id: string | null;
  student_id: string;
  score: number;
  max_score: number;
  feedback: string;
  published: boolean;
};
