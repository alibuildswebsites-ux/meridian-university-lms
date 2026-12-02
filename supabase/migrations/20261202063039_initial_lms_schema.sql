create extension if not exists pgcrypto;
create type public.app_role as enum ('student', 'faculty', 'admin');
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '', avatar_url text, programme text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null default 'student', assigned_at timestamptz not null default now(),
  primary key (user_id, role)
);
create table public.courses (
  id uuid primary key default gen_random_uuid(), code text not null unique, title text not null,
  description text not null default '', credits smallint not null default 0 check (credits between 0 and 60),
  term text, status text not null default 'draft' check (status in ('draft','published','archived')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.course_members (
  id uuid primary key default gen_random_uuid(), course_id uuid not null references public.courses(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  member_role text not null default 'student' check (member_role in ('student','instructor')),
  joined_at timestamptz not null default now(), added_by uuid references auth.users(id) on delete set null,
  unique (course_id, user_id)
);
create table public.assignments (
  id uuid primary key default gen_random_uuid(), course_id uuid not null references public.courses(id) on delete cascade,
  title text not null, instructions text not null default '', due_at timestamptz,
  max_score numeric(8,2) not null default 100 check (max_score > 0),
  allow_late boolean not null default false, published boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.submissions (
  id uuid primary key default gen_random_uuid(), assignment_id uuid not null references public.assignments(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  submission_text text not null default '', submission_url text,
  submitted_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique (assignment_id, student_id)
);
create table public.grade_records (
  id uuid primary key default gen_random_uuid(), course_id uuid not null references public.courses(id) on delete cascade,
  assignment_id uuid references public.assignments(id) on delete set null,
  student_id uuid not null references auth.users(id) on delete cascade,
  graded_by uuid references auth.users(id) on delete set null,
  score numeric(8,2) not null check (score >= 0), max_score numeric(8,2) not null check (max_score > 0 and score <= max_score),
  feedback text not null default '', published boolean not null default false, graded_at timestamptz not null default now()
);
create table public.course_announcements (
  id uuid primary key default gen_random_uuid(), course_id uuid not null references public.courses(id) on delete cascade,
  author_id uuid references auth.users(id) on delete set null, title text not null, body text not null,
  published_at timestamptz, created_at timestamptz not null default now()
);
create table public.learning_resources (
  id uuid primary key default gen_random_uuid(), course_id uuid not null references public.courses(id) on delete cascade,
  title text not null, description text not null default '', resource_type text not null default 'link',
  resource_url text, storage_path text, created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(), check (resource_url is not null or storage_path is not null)
);
create table public.academic_events (
  id uuid primary key default gen_random_uuid(), course_id uuid references public.courses(id) on delete cascade,
  title text not null, description text not null default '', starts_at timestamptz not null, ends_at timestamptz,
  location text, event_type text not null default 'class', created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(), check (ends_at is null or ends_at >= starts_at)
);
create table public.direct_messages (
  id uuid primary key default gen_random_uuid(), sender_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade, subject text not null, body text not null,
  is_read boolean not null default false, sent_at timestamptz not null default now(), check (sender_id <> recipient_id)
);

create index course_members_user_idx on public.course_members(user_id, member_role);
create index assignments_course_due_idx on public.assignments(course_id, due_at);
create index submissions_student_idx on public.submissions(student_id, submitted_at desc);
create index grades_student_idx on public.grade_records(student_id, graded_at desc);
create index announcements_course_idx on public.course_announcements(course_id, published_at desc);
create index resources_course_idx on public.learning_resources(course_id, created_at desc);
create index events_start_idx on public.academic_events(starts_at);
create index messages_recipient_idx on public.direct_messages(recipient_id, sent_at desc);

create function private.has_role(_role public.app_role) returns boolean
language sql stable security definer set search_path = '' as $$
  select (select auth.uid()) is not null and exists (
    select 1 from public.user_roles where user_id = (select auth.uid()) and role = _role
  );
$$;
create function private.is_course_member(_course_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select (select auth.uid()) is not null and exists (
    select 1 from public.course_members where course_id = _course_id and user_id = (select auth.uid())
  );
$$;
create function private.can_access_course(_course_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select (select auth.uid()) is not null and (private.has_role('admin') or private.is_course_member(_course_id));
$$;
create function private.can_manage_course(_course_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select (select auth.uid()) is not null and (
    private.has_role('admin') or exists (
      select 1 from public.course_members where course_id = _course_id
        and user_id = (select auth.uid()) and member_role = 'instructor'
    )
  );
$$;
create function private.is_enrolled_student(_course_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select (select auth.uid()) is not null and exists (
    select 1 from public.course_members where course_id = _course_id
      and user_id = (select auth.uid()) and member_role = 'student'
  );
$$;
create function private.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''), new.raw_user_meta_data ->> 'avatar_url')
  on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'student')
  on conflict (user_id, role) do nothing;
  return new;
end;
$$;

revoke all on function private.has_role(public.app_role) from public, anon;
revoke all on function private.is_course_member(uuid) from public, anon;
revoke all on function private.can_access_course(uuid) from public, anon;
revoke all on function private.can_manage_course(uuid) from public, anon;
revoke all on function private.is_enrolled_student(uuid) from public, anon;
revoke all on function private.handle_new_user() from public, anon, authenticated;
grant execute on function private.has_role(public.app_role) to authenticated;
grant execute on function private.is_course_member(uuid) to authenticated;
grant execute on function private.can_access_course(uuid) to authenticated;
grant execute on function private.can_manage_course(uuid) to authenticated;
grant execute on function private.is_enrolled_student(uuid) to authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure private.handle_new_user();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.courses enable row level security;
alter table public.course_members enable row level security;
alter table public.assignments enable row level security;
alter table public.submissions enable row level security;
alter table public.grade_records enable row level security;
alter table public.course_announcements enable row level security;
alter table public.learning_resources enable row level security;
alter table public.academic_events enable row level security;
alter table public.direct_messages enable row level security;

create policy "Users read own profile and admins read all" on public.profiles for select to authenticated
using (id = (select auth.uid()) or private.has_role('admin'));
create policy "Users update own profile" on public.profiles for update to authenticated
using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "Users read own roles and admins read all" on public.user_roles for select to authenticated
using (user_id = (select auth.uid()) or private.has_role('admin'));
create policy "Published courses are public; members and admins can view others" on public.courses for select to anon, authenticated
using (status = 'published' or private.can_access_course(id));
create policy "Course managers create courses" on public.courses for insert to authenticated with check (private.has_role('admin'));
create policy "Course managers update courses" on public.courses for update to authenticated
using (private.has_role('admin') or private.can_manage_course(id)) with check (private.has_role('admin') or private.can_manage_course(id));
create policy "Admins delete courses" on public.courses for delete to authenticated using (private.has_role('admin'));
create policy "Members and admins view course rosters" on public.course_members for select to authenticated
using (user_id = (select auth.uid()) or private.has_role('admin') or private.can_manage_course(course_id));
create policy "Course managers add members" on public.course_members for insert to authenticated
with check (private.has_role('admin') or private.can_manage_course(course_id));
create policy "Course managers update memberships" on public.course_members for update to authenticated
using (private.has_role('admin') or private.can_manage_course(course_id)) with check (private.has_role('admin') or private.can_manage_course(course_id));
create policy "Admins or course managers remove memberships" on public.course_members for delete to authenticated
using (private.has_role('admin') or private.can_manage_course(course_id));
create policy "Course members view assignments" on public.assignments for select to authenticated
using ((published and private.can_access_course(course_id)) or private.can_manage_course(course_id));
create policy "Course managers create assignments" on public.assignments for insert to authenticated with check (private.can_manage_course(course_id));
create policy "Course managers update assignments" on public.assignments for update to authenticated
using (private.can_manage_course(course_id)) with check (private.can_manage_course(course_id));
create policy "Course managers delete assignments" on public.assignments for delete to authenticated using (private.can_manage_course(course_id));
create policy "Students see own submissions; course managers see course submissions" on public.submissions for select to authenticated
using (student_id = (select auth.uid()) or private.can_manage_course(course_id));
create policy "Enrolled students submit own work" on public.submissions for insert to authenticated
with check (student_id = (select auth.uid()) and private.is_enrolled_student(course_id) and exists (
  select 1 from public.assignments a where a.id = submissions.assignment_id and a.course_id = course_id and a.published
));
create policy "Students update own submissions" on public.submissions for update to authenticated
using (student_id = (select auth.uid()) and private.is_enrolled_student(course_id))
with check (student_id = (select auth.uid()) and private.is_enrolled_student(course_id));
create policy "Students see published grades; course managers see course grades" on public.grade_records for select to authenticated
using ((student_id = (select auth.uid()) and published) or private.can_manage_course(course_id));
create policy "Course managers add grades" on public.grade_records for insert to authenticated with check (private.can_manage_course(course_id));
create policy "Course managers update grades" on public.grade_records for update to authenticated
using (private.can_manage_course(course_id)) with check (private.can_manage_course(course_id));
create policy "Course managers delete grades" on public.grade_records for delete to authenticated using (private.can_manage_course(course_id));
create policy "Course members view published announcements" on public.course_announcements for select to authenticated
using ((published_at is not null and private.can_access_course(course_id)) or private.can_manage_course(course_id));
create policy "Course managers create announcements" on public.course_announcements for insert to authenticated
with check (author_id = (select auth.uid()) and private.can_manage_course(course_id));
create policy "Course managers update announcements" on public.course_announcements for update to authenticated
using (private.can_manage_course(course_id)) with check (private.can_manage_course(course_id));
create policy "Course managers delete announcements" on public.course_announcements for delete to authenticated using (private.can_manage_course(course_id));
create policy "Course members view resources" on public.learning_resources for select to authenticated using (private.can_access_course(course_id));
create policy "Course managers create resources" on public.learning_resources for insert to authenticated
with check (created_by = (select auth.uid()) and private.can_manage_course(course_id));
create policy "Course managers update resources" on public.learning_resources for update to authenticated
using (private.can_manage_course(course_id)) with check (private.can_manage_course(course_id));
create policy "Course managers delete resources" on public.learning_resources for delete to authenticated using (private.can_manage_course(course_id));
create policy "Users view public and accessible course events" on public.academic_events for select to authenticated
using (course_id is null or private.can_access_course(course_id));
create policy "Course managers create events" on public.academic_events for insert to authenticated
with check (created_by = (select auth.uid()) and (private.has_role('admin') or (course_id is not null and private.can_manage_course(course_id))));
create policy "Course managers update events" on public.academic_events for update to authenticated
using (private.has_role('admin') or (course_id is not null and private.can_manage_course(course_id)))
with check (private.has_role('admin') or (course_id is not null and private.can_manage_course(course_id)));
create policy "Admins or course managers delete events" on public.academic_events for delete to authenticated
using (private.has_role('admin') or (course_id is not null and private.can_manage_course(course_id)));
create policy "Message participants read conversations" on public.direct_messages for select to authenticated
using (sender_id = (select auth.uid()) or recipient_id = (select auth.uid()));
create policy "Users send messages as themselves" on public.direct_messages for insert to authenticated with check (sender_id = (select auth.uid()));
create policy "Recipients mark messages read" on public.direct_messages for update to authenticated
using (recipient_id = (select auth.uid())) with check (recipient_id = (select auth.uid()));

grant select, update on public.profiles to authenticated;
grant update (full_name, avatar_url, programme, updated_at) on public.profiles to authenticated;
grant select on public.user_roles to authenticated;
grant select on public.courses to anon, authenticated;
grant insert, update, delete on public.courses to authenticated;
grant select, insert, update, delete on public.course_members to authenticated;
grant select, insert, update, delete on public.assignments to authenticated;
grant select, insert, update on public.submissions to authenticated;
grant select, insert, update, delete on public.grade_records to authenticated;
grant select, insert, update, delete on public.course_announcements to authenticated;
grant select, insert, update, delete on public.learning_resources to authenticated;
grant select, insert, update, delete on public.academic_events to authenticated;
grant select, insert on public.direct_messages to authenticated;
grant update (is_read) on public.direct_messages to authenticated;
