# BusinessOS — Release & Deployment Register

## Current posture
**Not production-ready.** The repository has a static public site and starter Auth/workspace/tenant-admin source. Backend configuration and end-to-end release evidence remain outstanding.

## Architecture
- GitHub Pages: static frontend only.
- Supabase (or separately approved backend): PostgreSQL, Auth, RLS, Storage and Edge Functions.
- Provider secrets stay in server-side secret storage, never browser code or Git.
- Separate development, staging and production projects/credentials/migration histories.

## Release gates
- [ ] Approved scope and release owner
- [ ] PR reviewed; CI passes on merge commit
- [ ] Secret/dependency scans clean
- [ ] Migrations applied and verified
- [ ] RLS and role-boundary tests pass
- [ ] Edge Functions deployed; secrets configured
- [ ] Auth URLs, email delivery and MFA verified
- [ ] Backup and restore drill completed
- [ ] Monitoring, alerts, incident owner and rollback ready
- [ ] Android and desktop smoke tests pass
- [ ] Accessibility, localization and performance gates pass
- [ ] Legal/privacy/consent review completed where applicable
- [ ] Product owner approval and release notes recorded

## Release history
| Version | Date | Environment | Evidence | Decision |
|---|---|---|---|---|
| Baseline | 2026-12-21 | Repository baseline | Git history; no production backend proof | Development only |

Only add release claims with verifiable commit, CI, deployment and test evidence.
