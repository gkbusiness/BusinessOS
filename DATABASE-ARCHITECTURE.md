# BusinessOS Database Architecture

## Principles
PostgreSQL; normalized transactional records; explicit tenant ownership; UTC timestamps; currency stored as integer minor units plus ISO currency code; immutable audit history for consequential actions; migrations checked into version control.

## Core domains
Identity: auth identities, profiles, memberships, roles, permissions, role_permissions. Tenancy: tenants/workspaces, memberships, invitations. Sales: customers, leads, lead_events, services, pricing_plans, quotations, quotation_items. Delivery: projects, project_milestones, tasks, files, approvals, revisions. Commerce: orders, order_items, invoices, payments, expenses, subscriptions, entitlements. Support: support_tickets, support_messages, notifications. Platform: activity_logs, AI_usage, automation_rules, automation_runs, integrations, feature_flags, translations, websites, website_versions.

## Required constraints
Use UUID primary keys; foreign keys; NOT NULL where meaningful; check constraints for non-negative amounts and valid states; unique tenant-scoped identifiers; indexes for tenant_id + common filter/sort keys; created_at/updated_at; soft deletion only where justified. Do not duplicate Auth password records in application tables.

## Tenant boundary
Every tenant-owned row carries tenant_id. Membership must be verified by database policy or trusted server function. Do not accept a client-supplied tenant_id as proof of access. Enable RLS on every tenant-owned table and test both read and write denial across tenants. Service-role credentials never reach browsers.

## Data lifecycle
Define purpose, sensitivity, retention and deletion/anonymization per table. Store only necessary customer data. Restrict file access using private buckets and signed URLs. Audit privileged access without logging secrets or full sensitive payloads.

This document is a target architecture, not a deployed database. Schema migrations and policy tests must be created before marking data features Functional.