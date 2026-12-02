drop function if exists public.admin_assign_user_role(uuid, public.app_role);
create policy "Admins assign student and faculty roles" on public.user_roles for insert to authenticated
with check (private.has_role('admin') and role in ('student', 'faculty'));
grant insert on public.user_roles to authenticated;
