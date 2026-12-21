# BusinessOS — Database Architecture

> Target logical model, not a claim that every table exists. Current repository contains a starter schema only.

## Identity and tenancy
`auth.users` (managed identity), `profiles`, `tenants`, `memberships`, `roles`, `permissions`, `role_permissions`, `membership_roles`, `invitations`.

## Domain tables
- CRM: customers, contacts, leads, lead_sources, lead_activities, opportunities, follow_ups.
- Sales/catalog: services, service_categories, pricing_plans, price_rules, discounts, quotes, quote_items, quote_versions, quote_approvals, orders, order_items.
- Delivery: projects, project_members, project_milestones, tasks, task_dependencies, deliverables, design_reviews, revision_requests.
- Finance: invoices, invoice_items, payments, payment_events, refunds, expenses, tax_records, subscriptions, subscription_events, usage_records.
- Customer success: support_tickets, support_messages, appointments, feedback, notifications.
- Content: pages, page_versions, assets, portfolio_items, testimonials (verified/consented only), blog_posts, knowledge_articles.
- Growth/learning: campaigns, campaign_events, courses, lessons, enrollments, assignments, assessments, certificates.
- AI/automation/integrations: ai_usage, ai_conversations, ai_feedback, knowledge_sources, automation_workflows, automation_runs, webhook_events, integrations.
- Governance: activity_logs, audit_logs, consents, privacy_requests, retention_policies, incidents, risk_register.

## Non-negotiable data rules
1. Every tenant-owned row has non-null tenant_id and tenant-scoped foreign keys.
2. Use constraints, transactions, server validation, idempotency keys and indexes based on measured queries.
3. Use decimal/numeric for money, ISO currency codes and UTC timestamps.
4. Enable RLS on all tenant-owned tables; test both allowed and denied access, including cross-tenant attempts.
5. Never store passwords, service-role keys, registrar passwords or card data.
6. Keep append-only audit events for privileged and financial transitions; redact secrets.
7. Use versioned migrations; document backup, restore and rollback/forward-fix.
8. Verify payment provider webhooks server-side; make processing idempotent.

## Relationships and migration order
Tenant 1:N memberships, customers, leads, services, quotes, orders, projects, invoices, tickets, assets and audit events. Customers relate to contacts, quotes, orders, projects, invoices and tickets. Quotes have items/versions/approvals; orders have items and may create projects; projects have milestones/tasks/deliverables; invoices have items/payment allocations; subscriptions have events/usage.

Migration order: identity/tenancy → roles → CRM → catalog/quotes/orders → projects/tasks → invoices/payments → support/notifications → content/assets → growth/academy → AI/automation/integrations → governance/reporting.
