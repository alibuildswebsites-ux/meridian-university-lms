create or replace function private.can_view_profile(_profile_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select (select auth.uid()) is not null and (
    _profile_id = (select auth.uid()) or private.has_role('admin') or exists (
      select 1 from public.course_members viewer
      join public.course_members target on target.course_id = viewer.course_id
      where viewer.user_id = (select auth.uid()) and viewer.member_role = 'instructor'
        and target.user_id = _profile_id
    )
  );
$$;
revoke all on function private.can_view_profile(uuid) from public, anon;
grant execute on function private.can_view_profile(uuid) to authenticated;
drop policy "Users read own profile and admins read all" on public.profiles;
create policy "Users and their course instructors can read profile" on public.profiles for select to authenticated
using (private.can_view_profile(id));
do $$ begin
  if to_regprocedure('public.rls_auto_enable()') is not null then
    execute 'revoke execute on function public.rls_auto_enable() from public, anon, authenticated, service_role';
  end if;
end $$;
