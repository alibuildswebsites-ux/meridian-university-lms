create or replace function private.is_course_student(_course_id uuid, _student_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.course_members where course_id = _course_id and user_id = _student_id and member_role = 'student');
$$;
revoke all on function private.is_course_student(uuid, uuid) from public, anon;
grant execute on function private.is_course_student(uuid, uuid) to authenticated;
drop policy "Course managers add grades" on public.grade_records;
drop policy "Course managers update grades" on public.grade_records;
create policy "Course managers grade enrolled students" on public.grade_records for insert to authenticated
with check (private.can_manage_course(course_id) and private.is_course_student(course_id, student_id));
create policy "Course managers update grades for enrolled students" on public.grade_records for update to authenticated
using (private.can_manage_course(course_id) and private.is_course_student(course_id, student_id))
with check (private.can_manage_course(course_id) and private.is_course_student(course_id, student_id));
revoke update on public.profiles from authenticated;
grant update (full_name, avatar_url, programme, updated_at) on public.profiles to authenticated;
