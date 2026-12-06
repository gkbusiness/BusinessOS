# Security and privacy baseline

## Repository safety
- Never commit API keys, tokens, passwords, private keys, customer records or production database dumps.
- Use environment variables and a secret manager in backend deployment.
- Review commits before pushing; rotate any secret accidentally exposed.
- GitHub Pages is static hosting, not a secure backend or database.

## Authentication and authorization
- Use a maintained authentication library where possible.
- Store passwords only with a modern password hashing function (never plaintext).
- Use secure, HttpOnly, SameSite cookies for browser sessions where appropriate.
- Enforce authorization server-side on every protected action.
- Apply least privilege; owner, admin, customer and staff scopes are distinct.
- Add MFA for privileged accounts where feasible.

## Tenant isolation
- Every tenant-owned record must carry a tenant/workspace boundary.
- Enforce tenant scope in backend queries and authorization checks.
- Never trust a tenant ID supplied by the browser without verifying membership.
- Add automated tests attempting cross-tenant access.

## Sensitive operations
Require explicit permission and, where appropriate, human confirmation for messaging, payment actions, pricing changes, exports, deletion, publishing and integrations.

## Data protection
- Define data categories, purposes, retention and deletion rules.
- Collect only necessary data.
- Provide access/export/deletion request processes.
- Keep audit logs for privileged actions without logging secrets.
- Encrypt data in transit and protect stored data according to deployment capabilities.
- Establish backups and periodically test restoration.

## AI safety and governance
- Restrict tools by role and task.
- Treat retrieved documents and external content as untrusted data.
- Do not allow AI to independently move money, change prices, export sensitive records or send bulk messages.
- Log tool execution and require human approval for consequential actions.
- Evaluate grounding, hallucinations, prompt injection, privacy leakage and language quality.

## Release gate
Threat review, dependency/license review, access-control tests, tenant-isolation tests, input validation, rate limits, backup/restore test, accessibility, mobile and human approval.
