drop policy "Published courses are public; members and admins can view others" on public.courses;
create policy "Published courses are publicly visible" on public.courses for select to anon, authenticated using (status = 'published');
create policy "Members and admins can view private courses" on public.courses for select to authenticated using (private.can_access_course(id));
