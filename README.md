# BusinessOS — GitHub-ready foundation

> **Project status: Foundation / prototype.** This repository is a clean starting point for the BusinessOS platform. It is not yet a complete production SaaS, and the UI must not be represented as proof that every planned feature is functional.

## Included
- Responsive, bilingual (Hindi/English) BusinessOS public dashboard shell.
- Top navigation; no permanent left sidebar.
- Light/dark theme toggle.
- Feature directory with planned/blueprint status labels.
- Master blueprint and requirements register covering the discussed ecosystem.
- Architecture, security, privacy, release, and implementation documentation.

## Not yet implemented
Real authentication, database persistence, tenant isolation, payments, CRM workflows, website publishing, AI inference, integrations, automation execution, analytics ingestion, backups, and production security. These require backend services and testing.

## Run locally
Open `index.html` in a browser, or use GitHub Pages after uploading the repository.

## Publish with GitHub Pages
1. Create a GitHub repository named `businessos`.
2. Upload the contents of this folder (not the ZIP itself).
3. In **Settings → Pages**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Important deployment warning
GitHub Pages hosts static frontend files only. Never put API keys, passwords, database credentials, private customer data, or secret configuration in this repository. A production backend must be deployed separately.

## Project rules
- Product name: **BusinessOS**.
- No permanent left sidebar.
- Hindi + English across the whole platform.
- Free/open-source-first; no paid external API dependency as a design goal.
- Do not invent testimonials, customers, revenue, metrics, or completed features.
- Mark features as Planned, Designed, In Development, Functional, Tested, Approved, Released, or Deprecated.
- Human approval for sensitive actions.
- No production release without security, accessibility, responsive, functional, and human review.

See `docs/` for the master specification.
