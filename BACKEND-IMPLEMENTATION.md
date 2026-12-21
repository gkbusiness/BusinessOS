# Backend Implementation Boundary

The public site is static. It does not provide authentication, database persistence, private file storage, privileged operations, AI inference or payment processing. Never place secrets in browser code or public repository files.

Supabase is a candidate for PostgreSQL, Auth, Storage and Edge Functions. Verify current free-tier limits, supported region, backup/restore options and fees before adoption.

Before live modules: separate dev/staging/prod; define schema/migrations/indexes/constraints/ownership; enable RLS on every tenant-owned table; enforce server-side roles and tenant membership; keep service-role/provider credentials in server secrets; configure Auth verification/recovery/session/MFA; add rate limits, validation, audit events and storage policies; test cross-tenant denial; exercise backups/restores; document monitoring, incident response and rollback.

GitHub Pages hosts static files only. Backend functions run on a supported backend runtime. No backend feature is Functional or Released until real configuration, authorization tests, failure handling, logs and end-to-end verification exist.