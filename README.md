# BusinessOS

A connected business operating system and digital business platform. India-first, mobile-first, Hindi/English and designed for progressive international expansion.

> **Current status: early development, not a production SaaS.** The public website and early Auth/workspace/tenant-admin source are in the repository. Most enterprise modules remain planned or in development. Code presence is not live deployment.

## Public website

The public site includes Home, About, Platform, Solutions, Industries, FAQ, Help Center, Journal, Contact, policy drafts, SEO metadata, sitemap, robots and 404. The `pages/` directory now lists all 561 page-registry entries across 25 divisions; registry-backed route shells are rendered by the shared `404.html` fallback where a standalone route file is not yet present. Dedicated About and FAQ pages are `about.html` and `faq.html`. Desktop/mobile navigation and footer link to About, FAQ and Admin Control Center.

Public enquiry/bug/feature forms create GitHub issues. These submissions are public, not a private CRM inbox. Do not submit confidential or personal information.

The Experience Center is a concept, pricing/checkout is deferred, and no portfolio/testimonials are fabricated. Legal documents are drafts and need qualified review.

## Auth, workspace and Admin

- `auth.html` / `auth.js`: Supabase Auth UI; not connected until project configuration and email setup.
- `workspace.html` / `workspace.js`: starter workspace CRUD for Leads, Customers, Projects and Tasks; requires live Supabase configuration and migrations.
- `admin.html` / `admin.js`: tenant settings, member list, invitation/role controls and audit viewer; requires migrations and deployed Edge Functions.
- `supabase/schema.sql` and migrations: starter schema, tenant integrity and tenant-admin settings. This is not the full domain schema.
- `supabase-config.js`: intentionally blank public Project URL/key. Public signup remains disabled. Never put a service-role/secret key in browser code or Git.

Setup instructions: `AUTHENTICATION-SETUP-HI.md` and `ADMIN-CONTROL-SETUP-HI.md`.

## Deployment

GitHub Pages → Settings → Pages → Deploy from a branch → `main` → `/(root)`. Wait for the deployment workflow and test the deployed URL on Android and desktop. GitHub Pages serves static frontend only; database, Auth, Edge Functions and AI require a backend.

## Status and requirements

Use `PAGE-REGISTRY.md` as the authoritative 561-page identity/route list and `PAGE-IMPLEMENTATION-TRACKER.md` for per-page evidence. Read `FEATURE-STATUS.md` and `REMAINING-IMPLEMENTATION-REGISTER.md` before calling any module complete. The register lists implementation status, remaining acceptance evidence and external prerequisites.

## Non-negotiable engineering rules

- Preserve the BusinessOS name, green theme and existing requirements.
- No permanent left sidebar; desktop horizontal navigation and mobile-adaptive controls.
- No fake customers, testimonials, revenue, metrics, payment confirmations or AI claims.
- Mark illustrative data and planned features clearly.
- Enforce tenant isolation, RLS, server-side authorization, validation and audit.
- Never commit secrets. Human approval for sensitive actions.
- No production release before functional, security, accessibility, responsive, performance and operational tests.
