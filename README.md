# BusinessOS

A connected business operating system and digital business platform. India-first, mobile-first and designed for international expansion.

> **Current status: public website foundation / early development.** This is not yet a complete production SaaS. Admin, customer, staff, CRM, billing, AI, Website Studio and automation capabilities remain planned until individually implemented and tested.

## Public website

Root-level `index.html`, `styles.css` and `app.js` form a static, human-authored website. The current public foundation includes Home, About, Platform, Solutions, Industries, Experience Center concept, Portfolio status, Pricing status, FAQ/Help, Legal status and Contact sections; responsive navigation; local light/dark preference; a Hindi/English toggle for primary navigation and hero copy; and reduced-motion-aware reveal effects.

**Important limitations:** Hindi translation is not yet complete across the full page. Contact enquiries are not persisted. Registration, login, checkout, subscription, payment, blog/CMS, searchable help and legal documents are not active. The workspace preview is illustrative and intentionally shows no fabricated business metrics. The portfolio does not claim unverified customer work.

See [PUBLIC-WEBSITE-CHECKLIST.md](PUBLIC-WEBSITE-CHECKLIST.md) for the Point 1 acceptance record and exit gate.

## GitHub Pages deployment

Repository Settings → Pages → Deploy from a branch → choose main and /(root) → Save. Wait for deployment and test on mobile and desktop. GitHub Pages serves static frontend only; it cannot host the database, authentication server, AI inference or privileged backend actions.

## Repository rules

Preserve requirements and docs; no silent feature removal. No permanent sidebar. Root-level files preferred; do not weaken security to force flat structure. Never commit secrets. No fake testimonials, customer logos, usage metrics, payment confirmations or live integrations. Label planned features and illustrative content.

Read MASTER-BLUEPRINT.md, BUILD-PLAN.md, ARCHITECTURE.md, DESIGN-SYSTEM.md, BACKEND-IMPLEMENTATION.md, SECURITY-AND-PRIVACY.md, REQUIREMENTS-REGISTER.md and SUPABASE-SETUP-HI.md before extending the product. The initial Supabase schema is in `supabase/schema.sql`; it must be applied and tested in a fresh Supabase project before any backend feature is considered live.

Open index.html in a modern browser for local preview. Google Fonts are optional; system fallbacks are provided.
