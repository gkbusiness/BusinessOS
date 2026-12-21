# Backend Implementation Boundary

The public site is static. Supabase Auth client integration has been added on the development branch, but no Supabase project URL or publishable key is configured yet. Therefore registration, login and password recovery are **not live**.

Supabase is the selected foundation for PostgreSQL, Auth, Storage and Edge Functions. Verify current free-tier limits, supported region, backup/restore options and fees before adoption.

## Authentication foundation
- `auth.html` and `auth.js`: email signup, password sign-in, password recovery/update, sign-out and session restore.
- `supabase-config.js`: intentionally blank public URL and publishable-key placeholders. No service-role key is allowed in browser code.
- `supabase/schema.sql`: Auth profile trigger, tenant/membership starter schema and RLS policies.
- `supabase/migrations/202612210001_auth_tenant_integrity.sql`: updated-at triggers and same-tenant relationship checks.
- `AUTHENTICATION-SETUP-HI.md`: project configuration and manual test steps.

## Not implemented yet
No admin dashboard, tenant onboarding UI, invitation flow, role-management endpoint, MFA enforcement policy, private contact intake, billing, support portal or production monitoring. Signing in does not grant admin access. No user is redirected to a fake dashboard.

## Security requirements
Separate dev/staging/prod; define schema migrations/indexes/constraints/ownership; enable RLS on every tenant-owned table; enforce server-side roles and tenant membership; keep service-role/provider credentials in server secrets; configure Auth verification/recovery/session/MFA; add rate limits, validation, audit events and storage policies; test cross-tenant denial; exercise backups/restores; document monitoring, incident response and rollback.

GitHub Pages hosts static files only. Backend functions run on a supported backend runtime. No backend feature is Functional or Released until real configuration, authorization tests, failure handling, logs and end-to-end verification exist.
