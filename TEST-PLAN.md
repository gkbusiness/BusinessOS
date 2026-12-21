# BusinessOS Test Plan

## Static website
- Verify all internal anchors and external links.
- Test desktop, tablet and Android viewport widths; no horizontal overflow.
- Verify mobile menu opens/closes, closes on link selection and Escape, and exposes aria-expanded.
- Verify theme preference and graceful localStorage failure.
- Verify scroll reveal with IntersectionObserver and reduced-motion preference.
- Check console errors, missing assets, semantic landmarks, heading order, keyboard focus and color contrast.

## Backend (before launch)
- Authentication signup, verification, login, recovery, expiry and logout.
- Role permission matrix positive and negative tests.
- Cross-tenant read/write denial for every tenant table and storage bucket.
- Validation, rate limits, idempotency, replay protection and audit coverage.
- Payment sandbox, webhook signature and reconciliation tests where payment provider is enabled.
- Backup restoration, migration rollback, monitoring and incident drills.

## Release gate
No feature may be labelled Tested without recorded reproducible test evidence. No production launch before security, accessibility, privacy, performance and owner acceptance review.