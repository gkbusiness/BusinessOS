# BusinessOS — Feature Registry

> Evidence-based planning register. “Planned” does not mean implemented. Refer to `FEATURE-STATUS.md` and `REMAINING-IMPLEMENTATION-REGISTER.md` for repository evidence.

## Product divisions and required capabilities

| ID | Division | Required capabilities | Acceptance evidence |
|---|---|---|---|
| F01 | Public Website | Home, About, Platform, Solutions, Industries, Pricing, Services, Portfolio, Experience Center, Contact, FAQ, Help, Journal, legal, SEO, sitemap, 404 | Responsive route checks, valid links, accessibility and content review |
| F02 | Identity & Access | Auth, verification, recovery, MFA, sessions, profiles, workspace membership, invitations | Auth lifecycle tests, role boundary tests, abuse controls |
| F03 | Admin Control Center | Global/tenant settings, users, roles, permissions, content, theme, pricing, feature flags, audit, integrations, operations | Server authorization, immutable audit evidence, admin workflow tests |
| F04 | Customer Platform | Customer dashboard, orders, quotes, projects, files, approvals, tickets, appointments, privacy requests | Tenant/customer isolation and full customer journey |
| F05 | Staff Workspace | Assigned work, projects, tasks, calendars, workload, reviews, internal communication | Role-scoped staff workflows and assignment tests |
| F06 | CRM & Sales Intelligence | Lead capture, pipeline, scoring, sources, ownership, follow-ups, opportunities, forecasting | Pipeline transition, dedupe, assignment and report tests |
| F07 | Sales & Quotes | Proposal/quote builder, versions, tax, discounts, milestones, approvals, PDF, expiry | Calculation tests and customer approval audit |
| F08 | Project Delivery | Projects, milestones, tasks, dependencies, files, reviews, revisions, quality and release gates | Project lifecycle and customer visibility tests |
| F09 | Website Studio | Site/page/section/component builder, design tokens, assets, responsive previews, SEO, forms, publish | Safe preview/publish, versioning, visual and accessibility tests |
| F10 | Experience Center | Interactive demos, industry templates, feature/workflow/device previews, feedback | Demo labeling, no fake integrations, feedback capture tests |
| F11 | Operations Suite | Orders, services, vendors, inventory/assets, SOPs, internal requests, operations reporting | Permission-scoped operational workflows |
| F12 | Finance & Billing | Expenses, invoices, payments, reconciliation, refunds, taxes, subscriptions, usage, renewals | Ledger integrity, reconciliation, provider webhook verification |
| F13 | Growth OS | Campaigns, content, social drafts, brand voice, SEO, referrals, experiments, analytics | Consent-aware integrations and measurable campaign events |
| F14 | Smart Order | Guided service selection, requirements, scope, estimates, readiness, order submission | Deterministic pricing rules, validation, customer confirmation |
| F15 | Academies | Courses, lessons, assignments, assessments, progress, certificates, authoring | Enrollment/access rules, assessment and progress tests |
| F16 | AI Platform | Assistant tools, prompt library, knowledge sources, usage, limits, consent, provider settings, evaluation | Server-side key custody, cost limits, safety and audit tests |
| F17 | Motion System | Motion tokens, transitions, interaction patterns, reduced-motion support | Reduced-motion and performance checks |
| F18 | Domain & Hosting | Domain inventory, verification, DNS guidance, hosting, deployments, SSL, renewals, handover | Verified status only; no registrar password collection |
| F19 | Customer Success | Support inbox, SLA, health, onboarding, renewals, feedback, escalation | Ticket lifecycle and SLA calculations |
| F20 | Automation | Triggers, actions, conditions, schedules, retries, dead-letter queue, approvals, logs | Idempotency, retry, permission and failure tests |
| F21 | Governance & Security | RLS, tenant isolation, access reviews, consent, retention, privacy, incidents, risks | Security test evidence, reviewed policies and incident drills |
| F22 | Developer & Integrations | APIs, webhooks, OAuth, app catalog, sandbox, logs, diagnostics | Authenticated API contract and webhook signature tests |
| F23 | Design Intelligence | Reference patterns, design standards, responsive/accessibility standards, approvals | Design review and visual regression evidence |
| F24 | Organization Management | Organization, departments, teams, staff roles, internal calendar/docs/reports | Organization-level permissions and audit |
| F25 | Global Utilities | Search, command palette, notifications, preferences, imports/exports, offline/error/status | Global UX, privacy, failure and accessibility tests |

## Cross-cutting requirements

- Preserve BusinessOS branding and the existing green theme.
- Desktop: clean horizontal navigation; do not add a permanent left sidebar. Mobile: adaptive navigation and touch-friendly controls.
- Hindi and English translation coverage; no hard-coded user-facing strings where localization is required.
- Mobile-first performance, keyboard access, semantic structure, screen-reader labels, contrast, zoom and reduced motion.
- Every state must be real: loading, empty, error, success, permission denied, offline and retry.
- Never fabricate customers, testimonials, revenue, payment confirmation, analytics or AI output provenance.
- Record feature owner, dependencies, status, tests, evidence, known limitations and release decision.
