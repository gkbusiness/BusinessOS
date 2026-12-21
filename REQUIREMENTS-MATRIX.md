# BusinessOS — Requirements & Acceptance Matrix

## Global requirement matrix

| ID | Requirement | Mandatory implementation | Verification |
|---|---|---|---|
| NFR-01 | Tenant isolation | Every tenant-owned record has tenant scope; enforce server-side and with PostgreSQL RLS | Cross-tenant read/write denial tests |
| NFR-02 | Authorization | Deny-by-default roles/permissions; verify on server/Edge Function, not UI alone | Positive and negative permission matrix tests |
| NFR-03 | Data integrity | Foreign keys, constraints, transactions, validation and idempotency | Migration, constraint and concurrency tests |
| NFR-04 | Secret management | No service-role, provider secret or private key in browser or Git | Secret scan and deployment configuration review |
| NFR-05 | Auditability | Actor, tenant, action, target, timestamp, request correlation and safe metadata | Audit completeness and tamper-resistance review |
| NFR-06 | Privacy | Consent, purpose limitation, retention, export and deletion workflows | Privacy request test and policy review |
| NFR-07 | Accessibility | Semantic HTML, keyboard, focus, labels, contrast, zoom and reduced motion | Automated + manual accessibility review |
| NFR-08 | Responsive UX | Phone-first layouts, tablet and desktop breakpoints | Real Android and desktop browser checks |
| NFR-09 | Localization | Hindi/English keys, locale formatting, fallback and translated validation | Language coverage report and native review |
| NFR-10 | Performance | Lazy loading, optimized assets, bounded queries, pagination and caching | Core Web Vitals and API latency report |
| NFR-11 | Reliability | Error handling, retry policy, idempotent jobs and graceful degradation | Failure injection and recovery tests |
| NFR-12 | Operations | Dev/staging/prod separation, migrations, backup and restore drill, monitoring | Environment checklist and restore evidence |
| NFR-13 | Security | Input validation, output encoding, CSRF/CORS policy, rate limits, abuse controls | Threat model and security test report |
| NFR-14 | Billing integrity | Verified provider webhooks, reconciliation, immutable transaction references | Duplicate/out-of-order webhook tests |
| NFR-15 | AI governance | Server-side provider access, consent, limits, provenance, safe fallback and logs | Prompt abuse, quota, cost and safety tests |
| NFR-16 | Honest product claims | Clearly label planned/demo/functional/released states | Content audit and evidence links |

## Page-level acceptance checklist

A page cannot be marked Tested until route loads on phone/desktop; navigation works; controls have real outcomes; form validation is tested; loading/empty/error/permission/offline states exist; API and DB operations are authorized; tenant scoping is verified; sensitive events are audited; Hindi/English coverage is checked; keyboard/reduced-motion behavior is checked; no console/network errors remain; and a test/evidence reference is recorded.

## Release gates

1. Requirements and design approved.
2. Threat model and data classification reviewed.
3. Migrations applied to a clean test environment.
4. Unit, integration, RLS, authorization and end-to-end tests pass.
5. Accessibility, responsive, performance and localization checks pass.
6. Backup and restore validated for data-bearing release.
7. Monitoring, alerting, rollback and incident owner defined.
8. Product owner approval and release note recorded.
