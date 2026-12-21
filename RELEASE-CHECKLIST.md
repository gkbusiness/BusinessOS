# BusinessOS Release Checklist

- [ ] Requirement IDs and release scope approved.
- [ ] No unreviewed changes or secrets in repository.
- [ ] Build/static asset checks pass.
- [ ] Mobile and desktop visual checks pass.
- [ ] Links, forms, keyboard and screen-reader checks pass.
- [ ] Reduced-motion and contrast checks pass.
- [ ] Backend authorization and tenant isolation tests pass (if backend is included).
- [ ] Privacy notice, retention and support process reviewed.
- [ ] Backup restore and rollback tested (if data service is included).
- [ ] Monitoring, error reporting and incident ownership configured.
- [ ] Third-party costs, limits and data processing reviewed.
- [ ] Feature status is evidence-backed; demo data clearly labelled.
- [ ] Owner approval recorded before production release.

GitHub Pages deployment does not release backend services. Each deployment target needs its own release and rollback record.