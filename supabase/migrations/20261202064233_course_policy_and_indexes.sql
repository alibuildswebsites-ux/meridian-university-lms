drop policy "Members and admins can view private courses" on public.courses;
drop policy "Published courses are publicly visible" on public.courses;
grant execute on function private.can_access_course(uuid) to anon;
create policy "Published courses and authorised members can view courses" on public.courses for select to anon, authenticated
using (status = 'published' or ((select auth.uid()) is not null and private.can_access_course(id)));
create index if not exists academic_events_course_id_idx on public.academic_events(course_id);
create index if not exists academic_events_created_by_idx on public.academic_events(created_by);
create index if not exists assignments_created_by_idx on public.assignments(created_by);
create index if not exists course_announcements_author_id_idx on public.course_announcements(author_id);
create index if not exists course_members_added_by_idx on public.course_members(added_by);
create index if not exists courses_created_by_idx on public.courses(created_by);
create index if not exists direct_messages_sender_id_idx on public.direct_messages(sender_id);
create index if not exists grade_records_assignment_id_idx on public.grade_records(assignment_id);
create index if not exists grade_records_course_id_idx on public.grade_records(course_id);
create index if not exists grade_records_graded_by_idx on public.grade_records(graded_by);
create index if not exists learning_resources_created_by_idx on public.learning_resources(created_by);
create index if not exists submissions_assignment_course_idx on public.submissions(assignment_id, course_id);
create index if not exists submissions_course_id_idx on public.submissions(course_id);
