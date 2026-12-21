# BusinessOS — Evidence-based Feature Status

Last repository audit: 21 December 2026. This document distinguishes code present in GitHub from features activated on a live backend. A file or UI is not proof of an operational service.

## Status key
- **Code present** — source/UI/schema exists in the repository.
- **Setup blocked** — requires owner-controlled service configuration or deployment.
- **In development** — incomplete workflow or acceptance tests.
- **Planned** — no complete implementation.
- **Released** — deployed and verified end-to-end. No backend module currently qualifies solely from repository inspection.

## 1. Public BusinessOS website

All 561 registry entries are now searchable in the public page directory. A shared route shell resolves the 557 unique route slugs, preserving the four documented duplicate routes with explicit page-ID selection. Because GitHub Pages serves missing paths through `404.html`, these route shells still return HTTP 404 and are not production/SEO-ready 200 routes. All business workflows remain separately tracked below; shell presence is not feature completion.

| Requirement | Evidence-based status | Remaining acceptance work |
|---|---|---|
| Home / Platform / Solutions / Industries | Code present | Android + desktop browser QA |
| About page | Code present: `about.html` | Live Pages verification, content review |
| FAQ page | Code present: `faq.html` | Live Pages verification, content review |
| About / FAQ / Admin navigation links | Code present in desktop, mobile and footer | Verify deployed navigation on devices |
| Help Center and Journal | Static content present | Search/CMS/support integration not built |
| Pricing / checkout | Deferred | Approved commercial scope, taxes, billing provider and reconciliation |
| Portfolio / testimonials | Deferred intentionally | Verified client permission and evidence |
| Experience Center | Concept only | Interactive builder, registry, device preview and quality gates |
| Contact / enquiry | Public GitHub issue forms | Private intake endpoint, consent, spam/rate limits, retention and CRM persistence |
| Hindi / English | Translation layer present | Full translation coverage and human proofreading |
| SEO / sitemap / robots / 404 | Code present | Verify deployed URL, canonical and search indexing |
| Accessibility / responsive / motion | Foundation present | Keyboard, screen reader, contrast, zoom, reduced motion and real-device audit |
| Legal pages | Draft only | Qualified legal review and verified business identity/contact |

## 2. Identity, database and workspace

| Requirement | Evidence-based status | Remaining acceptance work |
|---|---|---|
| Supabase Auth UI | Code present | Project URL/key, Auth URL allowlist, email delivery and end-to-end tests |
| Public signup | Intentionally disabled | Legal approval and server-verified consent workflow |
| Profile, tenant and membership schema | Starter SQL present | Apply to fresh project; migration and RLS tests |
| Tenant integrity migration | SQL present | Apply and verify cross-tenant denial |
| Leads / Customers / Projects / Tasks | Starter schema and generic workspace CRUD UI present | Live database setup, workflow fields, assignment, validation, pagination, audit and tests |
| Workspace creation / tenant switching | UI/source present | Live onboarding and membership verification |
| Session lifecycle | Source present | Live Auth tests, expiry/recovery and abuse protection |
| Notifications / file storage | Planned | Secure storage policies and notification service |
| Monitoring / backups / restore | Planned | Operational configuration and restore drill |

## 3. Tenant Admin Control Center

| Requirement | Evidence-based status | Remaining acceptance work |
|---|---|---|
| Admin page and settings UI | Code present | Supabase setup and browser QA |
| Member listing | Code present | Profile display, pagination and privacy review |
| Invite member / role update Edge Functions | Source present | Deploy, configure secrets/email and test all role boundaries |
| Settings audit trigger / audit viewer | SQL/UI present | Apply migration and verify audit integrity |
| Global Super Admin console | Planned | Secure bootstrap, global permission model, audit and break-glass procedure |
| Owner transfer / recovery | Planned | Verified multi-step ownership transfer and recovery |
| MFA enforcement | Planned | Privileged MFA policy and tested recovery |
| Invitation expiry / resend / revoke | Planned | Token lifecycle and email workflow |
| Bulk operations / audit export | Planned | Scoped permissions, export logging and privacy review |

## 4. Customer, staff and business operations

| Module | Status | Missing implementation |
|---|---|---|
| Customer portal | Planned | Customer-scoped dashboard, own orders/projects/files, approvals, tickets, export/deletion |
| Staff workspace | Planned | Assigned work, scoped customer communication, workload and review queues |
| CRM pipeline | Starter leads table only | New Lead → Contacted → Interested → Proposal Sent → Negotiation → Converted/Lost, scoring, source, owner, follow-up |
| Customer onboarding | Planned | Requirements, assets, domain, checklist, consent and handoff |
| Quotes / proposals | Planned | Line items, discounts, tax, milestones, PDF, approval, expiry |
| Orders | Planned | Order lifecycle, validation and customer confirmation |
| Project delivery | Starter projects/tasks only | Milestones, dependencies, assignments, time tracking, files and customer approvals |
| Design approvals / revisions | Planned | Versioned assets, revision limits, approval history |
| Invoices / payments | Planned | Invoice numbering, payment provider, webhook verification, reconciliation and refunds |
| Expenses / finance | Planned | Categories, receipts, permissions and reports |
| Support tickets / messages | Planned | Private intake, SLA, attachments, notifications and staff/customer scopes |
| Booking | Planned | Availability, time zones, conflict handling and confirmations |
| Subscriptions / entitlements | Planned | Plan catalogue, entitlement enforcement, billing and lifecycle |
| Domain / hosting lifecycle | Planned | Ownership, provider metadata, renewals and handover; never store registrar passwords |

## 5. Website Studio and Experience Center

| Module | Status | Missing implementation |
|---|---|---|
| Website Studio | Planned | Visual editor, component library, responsive preview, validation, version history and publishing |
| CMS / blog editor | Planned | Authenticated content workflow, draft/review/publish and SEO |
| Forms / products / booking widgets | Planned | Configurable components and secure submission APIs |
| Staging / production publishing | Planned | Build pipeline, preview URLs, approval, rollback and domain handover |
| Experience Center | Concept only | Demo registry, real interactions, role/device/language variants and quality certification |
| 25,000+ combinations | Future target only | Curated content pipeline; never claim achieved until measured |

## 6. Growth, sales, academy and AI

| Module | Status | Missing implementation |
|---|---|---|
| Growth OS / marketing | Planned | Campaigns, content calendar, approvals, attribution and consent |
| Sales intelligence | Planned | Pipeline analytics, forecast methodology and source data validation |
| Smart Order guidance | Planned | Requirements wizard, quote validation and customer approval |
| Academies | Planned | Course content, enrollment, progress, assessments and role separation |
| AI gateway / agents | Planned | Server-side provider adapter, budgets, access controls, prompt safety, logs and evaluation |
| AI knowledge retrieval | Planned | Approved sources, citations, freshness and grounding tests |
| AI usage accounting | Planned | Per-tenant quotas, cost tracking and abuse limits |
| Automation engine | Planned | Rule builder, triggers, queues, retries, idempotency and audit |
| Analytics | Planned | Event definitions, privacy, verified database-backed metrics and reporting |

## 7. Governance, security and release

| Requirement | Status | Acceptance evidence still required |
|---|---|---|
| Tenant RLS | Starter policies present | Live tests for every table and cross-tenant denial |
| Server-side authorization | Some admin functions present | Full permission matrix and endpoint-by-endpoint tests |
| Audit logs | Starter schema and settings trigger present | Tamper-resistance, coverage, retention and export |
| Feature flags | Planned | Server-enforced entitlements and release controls |
| Consent / privacy requests | Planned | Consent ledger, access/export/deletion and retention jobs |
| Rate limits / abuse protection | Planned | Tested limits on public and authenticated endpoints |
| Backups / disaster recovery | Planned | Scheduled backups and successful restore drill |
| CI / static validation | Existing workflow source | Latest main-branch run must be checked after each merge |
| Automated tests | Incomplete | Unit, integration, RLS, E2E, accessibility and performance suites |
| Dev / staging / production | Not configured as full environments | Separate projects, secrets and migration promotion |
| Production release | Not released | Legal, security, accessibility, browser, performance, operations and owner sign-off |

## External prerequisites that cannot be truthfully fabricated
1. A real Supabase project and its public Project URL + publishable/anon key.
2. Owner-run SQL migrations and Edge Function deployment with secrets stored only in Supabase.
3. Verified email delivery and redirect allowlist.
4. Legal entity/contact information and qualified review before collecting customer data or enabling signup.
5. Provider choices/credentials for payments, email, AI or other integrations if those services are activated. Keep integrations optional and free-tier-first.
6. Real-device testing and explicit production release approval.

**Release rule:** do not label a module Functional, Tested or Released until its acceptance evidence exists. The goal is complete implementation, not a large dashboard full of non-working buttons.
