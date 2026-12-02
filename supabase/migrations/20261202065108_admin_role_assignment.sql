create or replace function public.admin_assign_user_role(_user_id uuid, _role public.app_role)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null or not private.has_role('admin') then raise exception 'Administrator access required'; end if;
  if _role not in ('student', 'faculty') then raise exception 'Only student and faculty roles may be assigned through this function'; end if;
  if not exists (select 1 from auth.users where id = _user_id) then raise exception 'Account not found'; end if;
  insert into public.user_roles (user_id, role) values (_user_id, _role) on conflict (user_id, role) do nothing;
end;
$$;
revoke all on function public.admin_assign_user_role(uuid, public.app_role) from public, anon;
grant execute on function public.admin_assign_user_role(uuid, public.app_role) to authenticated;
