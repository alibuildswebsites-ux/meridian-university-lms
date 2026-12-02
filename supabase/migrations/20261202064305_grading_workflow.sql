alter table public.grade_records add constraint grade_records_assignment_student_unique unique (assignment_id, student_id);
alter table public.grade_records drop constraint if exists grade_records_assignment_id_fkey;
alter table public.submissions drop constraint if exists submissions_assignment_id_fkey;
create index if not exists grade_records_assignment_student_idx on public.grade_records(assignment_id, student_id);
