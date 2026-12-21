# BusinessOS

A connected business operating system and digital business platform. India-first, mobile-first and designed for international expansion.

> **Current status: early development.** The public website foundation is implemented on the development branch. BusinessOS is not yet a complete production SaaS. Admin, customer, staff, CRM, billing, AI, Website Studio and automation capabilities remain planned until individually implemented and tested.

## Public website — Point 1

The static public website includes Home, About, Platform, Solutions, Industries, Experience Center concept, Portfolio status, Pricing status, FAQ, Help Center, Journal, Contact, legal-document drafts and bilingual Hindi/English page support. It includes responsive desktop/mobile navigation, local light/dark theme, reduced-motion-aware reveal effects, basic SEO metadata, JSON-LD, sitemap, robots and a 404 page.

Public enquiry, bug and product-feedback forms create GitHub issues. **These submissions are public, not private. Do not submit passwords, personal IDs, payment details or confidential customer information.** No private contact inbox or CRM integration is connected.

Privacy, Terms, Service, Refund and Data Lifecycle pages are drafts only. They require qualified legal review and verified business identity/contact details before being treated as final policies or before customer data/payment collection begins.

The Experience Center is a concept gallery, not a live builder. Pricing is not active. Portfolio content is not fabricated. Registration/login is deferred to Point 2 and will require real Supabase Auth.

See [PUBLIC-WEBSITE-CHECKLIST.md](PUBLIC-WEBSITE-CHECKLIST.md) for the implementation record, automated checks and release blockers.

## GitHub Pages deployment

Repository Settings → Pages → Deploy from a branch → choose main and /(root) → Save. Wait for deployment and test on mobile and desktop. GitHub Pages serves static frontend only; it cannot host the database, authentication server, AI inference or privileged backend actions.

## Repository rules

Preserve requirements and docs; no silent feature removal. No permanent sidebar. Root-level files preferred; do not weaken security to force flat structure. Never commit secrets. No fake testimonials, customer logos, usage metrics, payment confirmations or live integrations. Label planned features and illustrative content.

Read MASTER-BLUEPRINT.md, BUILD-PLAN.md, ARCHITECTURE.md, DESIGN-SYSTEM.md, BACKEND-IMPLEMENTATION.md, SECURITY-AND-PRIVACY.md, REQUIREMENTS-REGISTER.md and SUPABASE-SETUP-HI.md before extending the product. The initial Supabase schema is in `supabase/schema.sql`; it must be applied and tested in a fresh Supabase project before any backend feature is considered live.

Open index.html in a modern browser for local preview. Google Fonts are optional; system fallbacks are provided.
