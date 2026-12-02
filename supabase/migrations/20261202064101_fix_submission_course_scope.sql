drop policy "Enrolled students submit own work" on public.submissions;
alter table public.assignments add constraint assignments_id_course_unique unique (id, course_id);
alter table public.submissions add constraint submissions_assignment_course_fkey
  foreign key (assignment_id, course_id) references public.assignments(id, course_id) on delete cascade;
alter table public.grade_records add constraint grade_records_assignment_course_fkey
  foreign key (assignment_id, course_id) references public.assignments(id, course_id) on delete cascade;
create policy "Enrolled students submit own work" on public.submissions for insert to authenticated
with check (student_id = (select auth.uid()) and private.is_enrolled_student(course_id) and exists (
  select 1 from public.assignments a where a.id = submissions.assignment_id
    and a.course_id = submissions.course_id and a.published
));
