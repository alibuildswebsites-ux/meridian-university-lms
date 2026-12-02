# University Website + Learning Management System — Implementation Plan

> **Working product identity:** Meridian University (a replaceable demo identity, not a claim about a real institution)
> **Repository:** `meridian-university-lms` (new repository; the original portfolio repository must remain untouched)
> **Working checkout:** `/root/Desktop/meridian-university-lms`
> **Target stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger
> **Document status:** Active implementation blueprint
> **Last updated:** 2026-12-02

---

## 1. Executive direction

Transform the existing portfolio website into a polished university digital experience with two connected surfaces:

1. **Public university website** for prospective students, families, researchers, alumni, partners, and the public.
2. **Learning Management System (LMS)** for enrolled students, faculty, and university administrators.

This is a product conversion, not a content-only reskin. The original site's visual DNA should remain recognizable while its information architecture, interactions, content model, and user workflows become university-specific.

The initial implementation will deliver a high-fidelity, responsive front-end prototype using realistic, clearly labeled sample data. It must not imply that demo sign-in, grade submission, enrollment, payments, messaging, or attendance are backed by a production identity provider or database. The architecture will make these integrations possible without embedding secrets or pretending that local demo state is a secure backend.

## 2. Audit findings and design assets to preserve

### Existing baseline

- Next.js 16 App Router with React 19 and strict TypeScript.
- Tailwind CSS 4 through the existing PostCSS integration.
- GSAP 3, `@gsap/react`, ScrollTrigger, and ScrollToPlugin registered centrally in `lib/gsap.ts`.
- Reusable reveal components with reduced-motion handling.
- Existing responsive sticky navigation and mobile menu.
- Existing visual system: pale neutral page surfaces, deep near-black feature sections, a saturated purple accent, subtle dot-grid backgrounds, thin structural borders, rounded interactive surfaces, compact mono labels, and oversized tight-tracked display headings.
- Existing motion language: staggered hero entrances, scroll-triggered fade/blur/translate reveals, low-amplitude hover elevation, marquee motion, and mobile navigation transitions.

### Preserve deliberately

| Design element | Conversion rule |
|---|---|
| Neutral light canvas | Retain for public content, catalogues, and information pages. |
| Near-black surfaces | Retain for hero moments, feature bands, portal navigation, and high-contrast panels. |
| Purple accent | Retain as the primary interaction and focus color. Do not introduce a competing accent palette. |
| Fine grid / border geometry | Reuse as the signature layout texture and section structure. |
| Display + body + mono font roles | Keep existing local font variables and typographic hierarchy. |
| GSAP + ScrollTrigger | Reuse existing central registration and `Reveal` pattern; no second animation framework. |
| Reduced motion | Preserve `prefers-reduced-motion` support for every new animated surface. |
| Responsive navigation | Keep the compact sticky header and refine it for public vs. LMS contexts. |

### Remove from the visible product

All personal portfolio copy, personal contact details, clinical service language, diet plans, condition pages, professional profile metadata, and personal profile structured data must be replaced. Do not copy personal information from the source portfolio into university pages, sample data, commit messages, or new repository metadata.

## 3. Product principles

1. **One coherent institution:** public website, programme catalogue, and LMS share a single identity and design system.
2. **Role-aware but predictable:** student, faculty, and administrator workspaces expose only the actions relevant to each role in the eventual authenticated system.
3. **Academic clarity:** course codes, term labels, due dates, credits, status labels, and progress are explicit and consistent.
4. **Useful density:** the public website is editorial and spacious; LMS pages are more information-dense but remain readable.
5. **No decorative functionality:** every visible button, filter, tab, form, and menu must work or be explicitly disabled/labeled as a future integration.
6. **Accessible by default:** keyboard navigation, visible focus, semantic headings, labels, contrast, reduced motion, and touch-sized controls.
7. **Honest prototype boundary:** demo content and client-side interactions are not production identity, authorization, persistence, or academic records.
8. **Separate source lineage:** all work is developed in a new repository. The `original portfolio source` remote is never used for push operations.

## 4. Audiences and roles

### Public audiences

- Prospective undergraduate and postgraduate applicants.
- Parents and guardians evaluating academic quality, affordability, and student support.
- Current students seeking quick access to the LMS and university services.
- Faculty, research partners, employers, and alumni.

### LMS roles

#### Student
- Overview of enrolled courses, weekly progress, unread announcements, upcoming classes, and due work.
- Course workspace with module list, lesson materials, and completion indicators.
- Assignment list with due dates, submission states, and clear upload/submission affordances.
- Academic calendar and class timetable.
- Gradebook with assessment breakdowns and instructor feedback placeholders.
- Course announcements and learning resources.

#### Faculty
- Teaching overview with assigned courses, sections, enrollment counts, and pending grading.
- Course management surface for modules, lessons, files, and announcements.
- Assignment authoring and grading queue.
- Roster and student progress overview.
- Office hours and schedule.

#### Administrator
- University operations overview: student count, active courses, faculty count, application pipeline, and operational alerts.
- Programme/course catalogue controls.
- User and role management surface.
- Academic term and calendar controls.
- Admissions pipeline overview.
- Audit and system activity summary.

**Prototype role switching** may be used to preview all three dashboards. It is a visual demonstration only. Production role changes must be derived from a verified server-side session and authorization policy.

## 5. Information architecture and route map

### Public website

| Route | Purpose | Main content / actions |
|---|---|---|
| `/` | University home | Mission-led hero, featured programmes, proof points, campus/research highlights, news, admissions CTA, portal CTA. |
| `/about` | Institutional identity | Mission, vision, leadership placeholders, values, history, accreditation placeholders clearly marked for verification. |
| `/programs` | Programme discovery | Search, faculty/level filters, programme cards, duration, delivery mode, credits, entry requirements. |
| `/programs/[slug]` | Programme details | Overview, curriculum outline, outcomes, admission requirements, faculty contact placeholder, apply CTA. |
| `/admissions` | Applicant conversion | Application steps, intake dates, required documents, eligibility, fee/aid placeholders, application CTA. |
| `/research` | Research and innovation | Research themes, labs/centres, publications placeholders, research enquiry CTA. |
| `/campus` | Campus life | Student support, societies, facilities, library, wellbeing, accommodation and accessibility. |
| `/contact` | Enquiries | Campus contact details as replaceable placeholders, departments, enquiry form prototype, map placeholder (no invented real address). |
| `/login` | LMS gateway | Demo access selection and a clear prototype disclaimer; no collection of real passwords. |

### LMS workspace

| Route | Purpose | Core interactions |
|---|---|---|
| `/portal` | Role-aware dashboard | Student/faculty/admin demo workspace; role-specific KPIs, tasks, schedule, announcements. |
| `/portal/courses` | Course workspace | Enrolled/assigned course list, course progress, module links. |
| `/portal/assignments` | Assessment workflow | Filter by status/course, due dates, submission state, demo submit action. |
| `/portal/calendar` | Academic calendar | Week/month view, class and deadline events, event detail drawer. |
| `/portal/grades` | Gradebook | Assessment rows, marks, feedback, term summary. |
| `/portal/resources` | Learning resources | Search/filter downloadable learning items (demo links only until storage exists). |
| `/portal/messages` | Communication | Inbox/announcement view, unread state and read actions; no live messaging claims. |
| `/portal/faculty` | Faculty tools | Teaching load, roster, grading queue, course announcement and content authoring prototypes. |
| `/portal/admin` | Admin tools | Operational metrics, user/course management tables, admissions funnel, audit activity. |

Navigation may be incrementally enabled as the route surfaces land. No menu item should point to a dead route in the final MVP.

## 6. Experience and design system

### Brand direction

- Working identity: **Meridian University**. Treat this as a configurable placeholder; final institution name, logo, crest, location, accreditation, rankings, and contact channels must be supplied and verified before production launch.
- Voice: credible, academically ambitious, welcoming, direct, and globally legible. Avoid unsupported claims such as rankings, accreditations, graduate outcomes, partner logos, or enrollment figures.
- Copy: concise institutional statements, meaningful programme descriptions, explicit next steps, and transparent admissions information.

### Color and surface tokens

Reuse the source palette rather than creating a new one:

- Background: warm off-white / pale neutral.
- Surface: white.
- Secondary surface: very pale neutral.
- Foreground: deep charcoal.
- Muted text: muted slate.
- Border: light neutral grey.
- Primary accent: source purple (current `#5a44c4`; refine only if contrast testing requires it).
- Accent tint: light purple for hover, focus, and dark-surface highlights.
- Dark surface: source near-black (`#0b0a0f` / existing header black).

Portal tables and cards may use slightly stronger dividers and restrained status colors (success, warning, overdue) for meaning only. Status color must not become a competing brand accent.

### Typography

- Display: existing Plus Jakarta Sans font variable.
- Body: existing Inter font variable.
- Metadata: existing Roboto Mono variable.
- Establish hierarchy through weight, spacing, and line length rather than arbitrary font-size jumps.

### Components

Build reusable primitives under `components/university/` and `components/lms/`:

- `PublicHeader`, `PublicFooter`, `PortalShell`, `PortalSidebar`, `PortalTopbar`.
- `SectionHeading`, `Reveal`, `StatCard`, `StatusPill`, `ProgressBar`.
- `ProgrammeCard`, `NewsCard`, `EventCard`, `CourseCard`, `AssignmentRow`, `AnnouncementItem`.
- `EmptyState`, `SearchInput`, `FilterChips`, `FormField`, `AccessibleTabs`.

Prefer native HTML controls and semantic elements. Do not add a UI dependency merely to recreate existing Tailwind patterns.

### Motion specification

- Hero: soft staggered opacity + y translation using the existing GSAP context.
- Scroll reveals: existing `Reveal` / ScrollTrigger approach; one-time entrance and cleanup through `useGSAP`.
- Cards: subtle border/surface/elevation transitions, no large tilt or parallax that harms usability.
- Portal navigation: short state transitions and clear active-state changes.
- Sidebar/mobile drawer: short slide/fade with focus and body-scroll management.
- Loading: skeletons only where a real async boundary exists; demo pages should not simulate false network loading.
- Reduced motion: motion becomes instant or is removed while all information remains visible.
- Avoid continuous animation on dense LMS dashboards; motion must not compete with tasks and deadlines.

## 7. LMS capabilities and detailed workflows

### 7.1 Student learning flow

1. Student opens `/login` and enters the demo as a student (prototype only).
2. `/portal` shows today's class schedule, current term, course progress, due assignments, and announcements.
3. Selecting a course opens a course workspace with modules, resources, and completion state.
4. Assignment page supports status filters: All, To do, Submitted, Graded, Overdue.
5. Demo submission updates the local presentation state and displays a confirmation. It must be labeled as non-persistent prototype state.
6. Gradebook shows assessment weights/marks only from sample data and labels unpublished grades clearly.
7. Calendar shows classes, assessments, and academic events with accessible list fallback on mobile.

### 7.2 Faculty teaching flow

1. Faculty role preview opens a teaching overview.
2. A course is selected from assigned sections.
3. Roster shows student names as fictional demo data, attendance/progress summaries, and enrollment counts.
4. Grading queue filters pending submissions.
5. Faculty can preview grade entry and feedback composition; state is local demo state until a backend exists.
6. Course content and announcements can be composed in a draft UI with an explicit draft-only label.

### 7.3 Administrator operations flow

1. Admin role preview opens university operations overview.
2. KPI cards summarize sample student, faculty, course, and applicant counts.
3. User/course tables support search and status filters.
4. Admissions pipeline summarizes application stages.
5. Activity feed shows sample administrative events.
6. Destructive or privileged operations remain disabled until authenticated backend authorization and audit logging exist.

## 8. Data model and future backend contract

Keep sample data separate from React view components. Initial files should be typed, deterministic demo fixtures. Suggested future entities:

- `User`: id, name, email, avatar, role, status, departmentId.
- `StudentProfile`: userId, studentNumber, programmeId, cohort, academicStanding.
- `FacultyProfile`: userId, staffNumber, departmentId, officeHours.
- `Department`: id, name, code, description.
- `Programme`: id, slug, name, level, departmentId, duration, credits, deliveryMode, entryRequirements, learningOutcomes.
- `Course`: id, code, title, credits, termId, facultyId, description.
- `CourseSection`: courseId, instructorId, termId, meetingSchedule, capacity.
- `Enrollment`: studentId, courseSectionId, status, enrolledAt.
- `Module` / `Lesson`: courseId, order, title, contentType, resourceUri, estimatedMinutes.
- `Assignment`: courseId, title, instructions, dueAt, points, status.
- `Submission`: assignmentId, studentId, resourceUri, submittedAt, status, gradeId.
- `Grade`: submissionId, pointsAwarded, feedback, publishedAt.
- `Announcement`: courseId, authorId, title, body, publishedAt, audience.
- `CalendarEvent`: owner/courseId, startAt, endAt, eventType, location.
- `Message` / `Conversation`: senderId, recipientId, body, sentAt, readAt.
- `Application`: applicantId, programmeId, intakeId, status, submittedAt, checklist.

All database identifiers must be opaque and all access must be scoped to the authenticated user and their authorized institution/role. Academic record writes require server-side authorization, validation, audit events, and transactional handling.

### Backend integration decision gate

Do not bolt a database or authentication provider into this visual milestone without a separate integration decision. Before production data work, choose and document:

- Identity provider and session strategy (e.g. institutional SSO/OIDC).
- Database and ORM / typed query layer.
- Object storage for submissions and learning materials.
- Email/notification provider.
- Calendar and meeting integrations.
- Audit log retention and backup policy.
- FERPA/GDPR or relevant local privacy obligations based on the actual institution and jurisdictions.

## 9. Security, privacy, and compliance requirements

- No real credentials, personal student data, grades, or private records in demo fixtures.
- No hard-coded secrets or service tokens; all secrets remain in server-only environment variables.
- Authentication must be checked on the server for every protected read and mutation.
- Authorization must be role- and resource-scoped; hiding a button is not authorization.
- Students may access only their own enrollment, submissions, grades, and messages.
- Faculty may access only assigned sections and permitted student work.
- Admin permissions must be least-privilege and auditable.
- Validate server inputs and file type/size before accepting any upload.
- Use signed/short-lived storage URLs for private documents.
- Add CSRF protections as appropriate to the chosen auth/session approach, security headers, rate limiting, and abuse controls.
- Avoid exposing internal IDs, debug details, or confidential record data through client props and logs.
- Public contact/enquiry forms need server validation, abuse protection, and privacy notice before deployment.
- Prototype role switching and local state must be visibly labeled as demo-only and must never be presented as authentication.

## 10. Technical architecture

### App Router organization

- Root layout: fonts, global CSS, metadata defaults, and document shell only.
- Public website routes: shared public layout, sticky public header, footer, public content width.
- LMS routes: independent dashboard shell with sidebar/topbar and a more compact content grid.
- Feature-oriented modules: `components/university`, `components/lms`, `lib/university`, and `lib/demo-data`.
- Server Components by default; Client Components only for interactive filters, tabs, drawers, local demo forms, and client-only GSAP interactions.
- Centralized animation registration remains in `lib/gsap.ts`.
- Typed route metadata and SEO content must be university-specific; remove personal-profile and medical structured data.

### Suggested source layout

```text
app/
  layout.tsx
  page.tsx
  about/page.tsx
  programs/page.tsx
  programs/[slug]/page.tsx
  admissions/page.tsx
  research/page.tsx
  campus/page.tsx
  contact/page.tsx
  login/page.tsx
  portal/
    layout.tsx
    page.tsx
    courses/page.tsx
    assignments/page.tsx
    calendar/page.tsx
    grades/page.tsx
    resources/page.tsx
    messages/page.tsx
    faculty/page.tsx
    admin/page.tsx
components/
  university/
  lms/
  ui/
lib/
  university/
  demo-data/
  gsap.ts
  use-reduced-motion.ts
public/
  brand/
  media/
UNIVERSITY_LMS_IMPLEMENTATION.md
README.md
```

The structure may adapt to the working source layout, but public and portal layout concerns must remain separated.

## 11. Implementation phases and deliverables

### Phase 0 — Baseline and isolation (completed)

- [x] Confirm source repository and current branch.
- [x] Confirm clean working tree before conversion.
- [x] Inspect route structure, shared components, styles, animation system, and dependency manifest.
- [x] Install dependencies and inspect the installed Next.js 16 documentation before implementation.
- [x] Confirm a separate repository is required; never push to the source remote.

### Phase 1 — Product plan and design-system conversion (completed)

- [x] Create this detailed implementation blueprint.
- [x] Define replaceable university identity and typed sample data.
- [x] Convert global metadata, header/footer, navigation, and root styles.
- [x] Implement public home, programmes, admissions, about, research/campus, and contact surfaces.
- [x] Preserve GSAP reveal behavior and reduced-motion handling.

### Phase 2 — LMS shell and student-first dashboard

- [x] Add separate portal layout and navigation.
- [x] Build responsive dashboard overview for student role.
- [x] Build course, assignment, calendar, grades, and resources views.
- [x] Add meaningful demo interactions: filtering, local submission state, read/unread state, tabs, search, and status feedback.

### Phase 3 — Faculty and admin workspaces

- [x] Faculty teaching dashboard, course oversight, grading queue, and announcement draft UI.
- [x] Administrator operations dashboard, user/course tables, admissions pipeline, and activity feed.
- [x] Role-preview controls remain explicitly non-authenticated.

### Phase 4 — Quality, accessibility, performance, and documentation

- [x] Run TypeScript checks, ESLint, and production build.
- [ ] Fix console warnings, dead routes, broken links, hydration errors, and image/font failures.
- [ ] Verify mobile layouts at 390px and tablet/desktop breakpoints.
- [ ] Verify keyboard navigation, focus states, semantic structure, and reduced-motion behavior.
- [x] Update README with setup, architecture, demo access, and production limitations.
- [x] Remove legacy portfolio pages, personal data modules, source brief, source-specific SEO, and old design notes from the new product tree.

### Phase 5 — New GitHub repository and isolated push

- [x] Verify the intended new repository name is available under the authenticated GitHub account.
- [x] Create a **new public** repository named `meridian-university-lms` under the authenticated GitHub account.
- [x] Remove the inherited source origin before any push; only the newly created repository will be configured as origin.
- [x] Review `git status`, staged diff, secrets, ignored files, and commit contents.
- [x] Commit the conversion and push `main` to the new repository only.
- [x] Verify the pushed commit and remote URL with GitHub CLI.

## 12. Acceptance criteria

### Public website

- [ ] A visitor can understand the university, discover programmes, review admission steps, learn about research/campus life, and find contact information.
- [ ] Main navigation and calls to action lead to valid pages.
- [ ] Every institutional claim, statistic, address, fee, accreditation, and deadline is either verified or explicitly labeled sample/placeholder.
- [ ] Layout is responsive and consistent with the source theme.

### LMS

- [ ] Student, faculty, and admin demo views are distinguishable and navigable.
- [ ] Student can inspect courses, assignments, schedule, grades, resources, and announcements.
- [ ] Demo filters and local-state interactions behave coherently and state their persistence limitations.
- [ ] Faculty/admin views do not imply access to production student records.
- [ ] No protected action is wired to a fake backend endpoint.

### Engineering

- [ ] `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass.
- [ ] No old portfolio/clinical content remains in active public routes, metadata, sitemap, or robots-facing content.
- [ ] Reduced-motion users can access all content without animation.
- [ ] Mobile navigation and LMS sidebar are usable with keyboard and touch.
- [ ] New repository is the only push target; original portfolio remote is not used for pushing.

## 13. Risks and mitigations

| Risk | Mitigation |
|---|---|
| The source has extensive portfolio-specific copy and route data | Replace route metadata and visible pages systematically; search repository for old names and clinical terms before release. |
| The source public layout and portal need different navigation density | Split public and portal layouts rather than forcing one header across both. |
| Client-side demo actions are mistaken for real LMS operations | Label demo views and avoid credential collection or claims of persistence. |
| A beautiful dashboard hides missing backend requirements | Keep a production integration decision gate and document all mock boundaries. |
| Animations reduce performance or accessibility | Reuse GSAP context, limit motion in dashboards, respect reduced-motion preferences, and test mobile. |
| A push accidentally targets the original repo | Create new repo, remove inherited origin, verify remotes, and only then push. |

## 14. Definition of done for the first implementation pass

The first pass is complete when the new university identity and public routes replace the old portfolio experience, a polished student-first portal is navigable, faculty/admin previews demonstrate the product direction, the design and animation language remains cohesive, checks pass, and the work is pushed only to a newly created GitHub repository.

---

## 15. Live implementation log

### 2026-12-02 — Initial audit

- Confirmed working tree clean at source commit `d218035` on `main`.
- Confirmed the inherited Git remote is source-only and must never receive pushes; the final repository will be created with a fresh, orphaned Git history.
- Inspected the App Router pages, global styles, navigation, footer, GSAP registration, reduced-motion hook, and package manifest.
- Installed locked dependencies using `npm ci`.
- Read the installed Next.js 16 App Router project-structure, layouts/pages, server/client components, forms, and interactive-app guidance before implementation.
- Confirmed visual baseline: pale neutral canvas, deep near-black feature surfaces, purple accent, grid texture, Plus Jakarta Sans / Inter / Roboto Mono, GSAP/ScrollTrigger reveals.
- Replaced the old portfolio identity and routes with Meridian University public and LMS experiences. The original source remote remains unused for pushes.


### 2026-12-02 — First implementation pass

- Created the public university information architecture: home, about, programme catalogue and detail pages, admissions, research, campus, contact, and LMS entry.
- Added legacy route redirects so old portfolio URLs no longer expose clinical/nutrition content.
- Added a separate LMS shell with student, faculty, and administrator dashboard previews.
- Added courses, assignments, calendar, grades, resources, and messages views with purposeful local interactions and visible prototype boundaries.
- Preserved the source type roles, neutral/purple/near-black palette, dot-grid textures, GSAP hero stagger, ScrollTrigger reveal component, and reduced-motion behavior.
- Replaced the old icon/share assets with university-neutral branding and updated metadata, manifest, sitemap, robots, and `llms.txt`.
- Removed unused portfolio components, personal site/SEO data modules, source brief, source-specific design notes, and a portfolio utility script from the working tree.
- Updated `README.md` and package identity to `meridian-university-lms`.
- `npm run lint`, `tsc --noEmit`, and `npm run build` passed after resolving lint findings.
- Smoke-tested 20 public, portal, and metadata endpoints; all returned HTTP 200. Legacy `/practice`, `/conditions`, `/experience`, and `/locations/*` routes return redirects to their university equivalents.
- Chrome headless DOM checks confirmed the home page and faculty portal dashboard render with the expected university copy.
- Next: final content/remote isolation audit, clean orphaned Git history, create the new GitHub repository, push, and verify.


### 2026-12-02 — Repository isolation and release preparation

- Removed all legacy personal portfolio source components, profile data, source metadata, and unused assets that could disclose or represent the previous portfolio.
- Confirmed the current Git origin is inherited source history only; it will be removed before the new repository is connected.
- Preparing a single-root commit for the university application so the new repository has no ancestry or push relationship to the original portfolio repository.


### 2026-12-02 — New repository created

- Confirmed `alibuildswebsites-ux/meridian-university-lms` did not already exist.
- Created the new public GitHub repository.
- Removed the inherited portfolio remote from the working checkout before adding any new remote.
- Recreated the publish branch as an orphan branch so its first commit will have no parent and will not include the source portfolio history.
- Final staged review: no `.env`, credential, PEM, or secret files are staged; no prior portfolio identity is present in the app, data, README, public assets, or plan.
- Final `npm run lint`, `tsc --noEmit`, `npm run build`, and `git diff --cached --check` all pass.


### 2026-12-02 — Initial release pushed

- Published the university application to `https://github.com/alibuildswebsites-ux/meridian-university-lms` on the `main` branch.
- GitHub API verification confirmed the published initial application commit has zero parents; no source portfolio history was pushed.
- Local branch is now `main`, tracking `origin/main`; the old source-only local branch and temporary stash were removed.
- The final checkout is clean and its only configured remote is the new university repository.
