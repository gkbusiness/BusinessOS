# BusinessOS — Permission Matrix

Default deny. UI visibility is not authorization: enforce permissions in server actions/Edge Functions and PostgreSQL RLS.

| Role | Scope and permitted work | Restrictions |
|---|---|---|
| Owner | Full own-tenant administration, billing, ownership and data governance | Cannot bypass audit/security |
| Super Admin | Platform operations via audited break-glass | No routine tenant-content access |
| Admin | Assigned tenant settings, members, content and operations | No platform-wide access by default |
| Manager | Team workload, CRM/project oversight, approved reports | No ownership/security-policy changes |
| Sales Staff | Assigned leads, contacts, follow-ups and proposals within limits | No unrestricted finance/admin |
| Project Manager | Assigned projects, milestones, tasks, deliverables and reviews | No provider secrets/global roles |
| Developer | Assigned technical work and integration metadata | No production secrets/customer data by default |
| Designer | Assigned assets, designs, revisions and approvals | No finance/identity admin |
| Support Staff | Assigned tickets, messages and knowledge base | Sensitive data masked; no refunds unless separately granted |
| Finance Staff | Quotes, invoices, payments, expenses and reconciliation | No Auth secrets or unrestricted project files |
| Customer | Own profile, orders, quotes, projects, files, approvals and tickets | Strict own-record access; no internal notes |

Use resource-action permissions (e.g. lead.read, lead.update_assigned, invoice.refund_approve). Separate platform scope from tenant scope. Add expiry and audit to scoped grants. Require step-up authentication/approval for ownership transfer, billing, export, deletion, refunds and privilege elevation. Test role × resource × action × tenant, including revoked/suspended memberships.
