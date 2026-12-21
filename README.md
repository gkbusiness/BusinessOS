# BusinessOS

A connected business operating system and digital business platform. India-first, mobile-first and designed for international expansion.

> **Current status: public website foundation / early development.** This is not yet a complete production SaaS. Admin, customer, staff, CRM, billing, AI, Website Studio and automation capabilities remain planned until individually implemented and tested.

## Public website
Root-level index.html, styles.css and app.js form a static, human-authored website. No AI website generator or build step is used. Includes responsive top navigation, mobile bottom navigation, local light/dark preference, FAQ disclosures and restrained scroll reveals. Workspace artwork is illustrative, not live business data.

## GitHub Pages deployment
Repository Settings → Pages → Deploy from a branch → choose main and /(root) → Save. Wait for deployment and test on mobile and desktop. GitHub Pages serves static frontend only; it cannot host the database, authentication server, AI inference or privileged backend actions.

## Repository rules
Preserve requirements and docs; no silent feature removal. No permanent sidebar. Root-level files preferred; do not weaken security to force flat structure. Never commit secrets. No fake testimonials, customer logos, usage metrics, payment confirmations or live integrations. Label demo data and planned features.

Read MASTER-BLUEPRINT.md, BUILD-PLAN.md, ARCHITECTURE.md, DESIGN-SYSTEM.md, BACKEND-IMPLEMENTATION.md, SECURITY-AND-PRIVACY.md, REQUIREMENTS-REGISTER.md and SUPABASE-SETUP-HI.md before extending the product. The initial Supabase schema is in `supabase/schema.sql`; it must be applied and tested in a fresh Supabase project before any backend feature is considered live.

Open index.html in a modern browser for local preview. Google Fonts are optional; system fallbacks are provided.