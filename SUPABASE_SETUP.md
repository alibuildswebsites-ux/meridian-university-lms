# Meridian University — Supabase setup

## Connected project

- Supabase project ref: `sehbxvppskexglptepgo`
- Project URL: `https://sehbxvppskexglptepgo.supabase.co`
- Region: `ap-northeast-1`
- Production website: `https://meridian-university-lms.vercel.app`
- Auth callback route: `/auth/callback`

The frontend uses the Supabase publishable key and cookie-based SSR sessions via `@supabase/ssr`. No service-role key is used by the website or committed to this repository.

## Vercel environment variables

Set these in the Vercel project `meridian-university-lms` for Production, Preview, and Development:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://sehbxvppskexglptepgo.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<Supabase publishable key>
NEXT_PUBLIC_SITE_URL=https://meridian-university-lms.vercel.app
```

`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is designed for browser use; row-level security is the data boundary. Never put a Supabase secret/service-role key in a `NEXT_PUBLIC_` variable.

## Supabase Auth URL configuration

In Supabase Dashboard → Authentication → URL Configuration:

- Site URL: `https://meridian-university-lms.vercel.app`
- Redirect URLs:
  - `https://meridian-university-lms.vercel.app/auth/callback`
  - `http://localhost:3000/auth/callback`

Email sign-up is enabled in the connected project. Email confirmation is currently enabled (`mailer_autoconfirm=false`), so new users should confirm their address before signing in. Configure a production SMTP provider and test the confirmation/reset email templates before an institution-wide rollout.

## Social sign-in

Google OAuth is intentionally not part of this release. The login screen currently supports email/password registration and sign-in only.

## First administrator bootstrap

Every new account receives the `student` role via a database trigger. Users cannot grant themselves faculty or administrator permissions. After the institution owner registers and confirms their email, run this SQL in Supabase SQL Editor, replacing the email with the owner’s verified sign-in address:

```sql
insert into public.user_roles (user_id, role)
select id, 'admin'::public.app_role
from auth.users
where lower(email) = lower('owner@example.edu')
on conflict (user_id, role) do nothing;
```

The administrator panel can assign an account as an instructor on a course; this also adds the faculty global role. To grant faculty access manually, run:

```sql
insert into public.user_roles (user_id, role)
select id, 'faculty'::public.app_role
from auth.users
where lower(email) = lower('faculty@example.edu')
on conflict (user_id, role) do nothing;
```

Then sign out and back in so the new role is loaded. An administrator can create courses and assign student/instructor memberships from `/portal/admin`. Faculty members also need the `faculty` global role before `/portal/faculty` is available.

## Database model and protections

The project currently has 11 public tables: `profiles`, `user_roles`, `courses`, `course_members`, `assignments`, `submissions`, `grade_records`, `course_announcements`, `learning_resources`, `academic_events`, and `direct_messages`.

All 11 tables have RLS enabled. Role checks read `user_roles` (not user-editable Auth metadata). Profiles are self-visible, with limited visibility for course instructors/admins. Students can see their own published grades and submissions; instructors can work within their assigned courses; administrators can manage the academic catalogue and memberships. Grade rows are constrained to enrolled students and assignment/course pairs are enforced by foreign keys.

## Current functional scope and rollout caveats

- Email/password sign-up and sign-in, email confirmation, and sign-out.
- Student dashboard, course enrolments, published assignments and submission records, calendar/events, published grades, resources, and inbox.
- Faculty course management, assignment publishing, grading submissions, announcements, resource links, and course events.
- Administrator course creation, publishing, course membership assignment, and account/course counts.
- File uploads and a full messaging directory are not enabled yet; submissions currently support written responses and HTTPS links.
- The public university identity, programme catalogue, event copy, and fee/admissions details are sample content and must be replaced with institution-approved records before representing a real university.

The site is not a complete production SIS/LMS until official academic data, data-retention rules, backup/recovery, account recovery, SMTP, Google OAuth, file storage, and operational monitoring have been configured and tested.
