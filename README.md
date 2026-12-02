# Meridian University — Website & Learning Portal

A responsive university website and Learning Management System (LMS) interface prototype built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, and GSAP.

> **Prototype notice:** Meridian University is a replaceable demo identity. Programme information, campus details, event dates, and LMS records are illustrative. The portal uses client-side sample data only; production authentication, authorization, database persistence, file storage, messaging, grading, and admissions workflows are not connected.

## Getting started

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Main experiences

### Public university website

- `/` — university overview and featured programmes
- `/about` — institutional direction and values
- `/programs` — searchable programme catalogue
- `/programs/[slug]` — programme detail
- `/admissions` — application journey and document checklist
- `/research` — research themes and collaboration direction
- `/campus` — student experience and support areas
- `/contact` — university contact placeholders and enquiry form preview

### Learning portal

- `/login` — role-based demo entry
- `/portal` — student, faculty, and administrator dashboard preview
- `/portal/courses` — course progress
- `/portal/assignments` — assessment status and local demo submission interaction
- `/portal/calendar` — academic schedule preview
- `/portal/grades` — sample gradebook
- `/portal/resources` — searchable learning resource index
- `/portal/messages` — local inbox read/unread interaction
- `/portal/faculty` — teaching and grading tools preview
- `/portal/admin` — read-only administrative records preview

## Design system

The interface intentionally retains the source project's visual language: pale neutral surfaces, near-black feature panels, purple accent, structural borders, dot-grid textures, Plus Jakarta Sans / Inter / Roboto Mono typography, and GSAP/ScrollTrigger entrance and reveal effects. Reduced-motion preferences are respected.

## Engineering commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Production work still required

Before real university use, replace the placeholder identity and sample content with approved institutional information. Integrate institutional SSO/OIDC, server-side role/resource authorization, a database, private object storage, validated server mutations, audit logging, notification delivery, security headers, rate limiting, backups, and the applicable student-data privacy requirements. Never treat the role selector or local demo interactions as access control.

See [`UNIVERSITY_LMS_IMPLEMENTATION.md`](./UNIVERSITY_LMS_IMPLEMENTATION.md) for the complete product plan, routes, workflows, data model, security requirements, quality gates, and delivery phases.
