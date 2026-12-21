# BusinessOS Authorization Matrix

| Role | Scope | Default access |
|---|---|---|
| Owner | Own platform/tenant | Full administrative control; sensitive actions still audited |
| Super Admin | Assigned platform scope | Global operations only when explicitly granted |
| Admin | Assigned tenant | Manage approved tenant settings and users |
| Manager | Assigned team | Team workflows and scoped reports |
| Sales Staff | Assigned leads/customers | CRM records assigned or shared |
| Project Manager | Assigned projects | Project tasks, milestones, approvals |
| Developer | Assigned projects | Technical project assets; no finance by default |
| Designer | Assigned projects | Design files and review workflow |
| Support Staff | Assigned tickets | Support context only, limited customer fields |
| Finance Staff | Assigned finance scope | Quotes, invoices, payment records, expenses |
| Customer | Own customer account | Own projects, files, invoices, tickets and approvals |

This is a starting policy. Build explicit permission keys and role-permission mappings; apply deny-by-default. Enforce authorization on every backend request and in database RLS. UI hiding is not authorization. Cross-tenant access must fail even if a user changes IDs in requests. Record grants, revocations, exports, billing changes, publishing and destructive actions in audit logs. Never give all staff blanket access.