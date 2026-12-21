# BusinessOS API Contracts (Target)

No live API is currently exposed by the static GitHub Pages website. This document defines future resource boundaries, not deployed endpoints.

## Resource groups
- Identity: profile, memberships, invitations, sessions.
- Tenant administration: settings, users, role assignments, feature flags.
- CRM: leads, lead activities, customers, follow-ups.
- Delivery: projects, milestones, tasks, files, approvals, revisions.
- Commercial: services, pricing plans, quotations, orders, invoices, payment status.
- Support: tickets, messages, notifications.
- Website: drafts, assets, versions, approvals, publishing jobs.
- AI: approved assistant requests, usage, evaluations.
- Automation: rules, runs, retry requests, audit trail.

## Contract rules
Use JSON; stable versioned paths; authenticated identity; server-side authorization; tenant membership checks; schema validation; pagination; idempotency keys for create/payment/webhook operations; consistent error shape; request correlation ID; rate limits; audit events for sensitive mutations. Never expose internal exception traces, secrets, service-role credentials or unrestricted database access.

## Standard error shape
{ "error": { "code": "VALIDATION_ERROR", "message": "A field is invalid.", "request_id": "opaque-id" } }

Before implementing each endpoint, define request/response schema, permissions, tenant boundary, validation, rate limit, audit event, retry/idempotency behavior and tests.