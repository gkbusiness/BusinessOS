# BusinessOS — UI UX Pro Max Design System

Status: Applied to the Me94 baseline in the BusinessOS destination branch.
Product: BusinessOS, an integrated business operating system and digital business platform.
Audience: Small-business owners, growing teams, customers, sales and operations staff.
Surface: Public website, Experience Center, project/order journeys, authentication and workspace.

## Research basis
Applied the UI UX Pro Max skill's searchable product, style, palette, typography and UX guidance. Product fit is a hybrid of SaaS (General) and B2B Service. The selected visual direction is Minimalism & Swiss Style, with restrained Bento grouping where it improves scanning. The landing pattern is Hero + Features + CTA, supported by a product preview and clear trust/availability messaging.

The skill prioritizes accessibility, touch/interaction, performance, style selection, responsive layout, typography/color, animation, forms, navigation, then charts. This implementation keeps existing HTML/JS workflows and applies a progressive CSS layer rather than replacing functional page markup.

## Design decisions
- Brand character: calm, precise, capable, dependable; premium without decorative overload.
- Primary: deep navy #0F172A; hover #1E293B.
- Action accent: blue #2563EB; hover #1D4ED8.
- Positive state: teal #0F766E.
- Canvas: #F8FAFC; surfaces #FFFFFF; muted surface #F1F5F9.
- Text: #0F172A; secondary text #64748B.
- Borders: #E2E8F0; stronger border #CBD5E1.
- Typography: Space Grotesk for display/headings; DM Sans for body and controls.
- Shape: 10px control radius, 14px component radius, 20px cards, 26px large surfaces.
- Elevation: light border and restrained shadows; stronger elevation only on hover/focus.
- Motion: 160–220ms feedback, contextual easing, no layout-shifting animation; reduced-motion respected.
- Navigation: horizontal top navigation on desktop; compact menu patterns on mobile; no persistent sidebar.
- Responsive targets: 375/390px phone, 768px tablet, 1024px laptop, 1440px desktop.

## Component rules
1. Keep all existing routes, forms, IDs, data attributes and JavaScript hooks intact.
2. Primary CTA uses navy fill; secondary actions remain outlined or quiet.
3. Inputs keep visible labels, clear focus, readable errors and at least 16px mobile text.
4. Interactive controls target at least 44×44px where practical.
5. Cards use consistent border, radius and spacing; avoid decorative overload.
6. Do not use emoji as structural icons; prefer SVG/vector icons for new controls.
7. Keep text wrapping natural; no fixed-width text that clips at narrow viewports.
8. Maintain visible keyboard focus, skip links, semantic landmarks and accessible names.
9. Motion must communicate state or hierarchy and honor prefers-reduced-motion.
10. Preserve truthful feature-status labels and clearly label demo/sample data.

## Implementation
- assets/uiux-pro-max.css: shared design tokens and progressive component overrides.
- design-system/businessos/tokens.css: reusable CSS custom properties.
- design-system/businessos/pages/landing.md: public landing-page composition.
- assets/design-system-refinement.css and public-pages.css load the shared layer for existing page families.

## Validation checklist
- [ ] 375px phone: no horizontal overflow; menus and CTAs remain operable.
- [ ] 768px tablet: content grids collapse cleanly and preserve reading order.
- [ ] 1024px and 1440px: max-width and spacing remain balanced.
- [ ] Keyboard: skip link, visible focus, logical tab order.
- [ ] Motion: reduced-motion removes nonessential animation.
- [ ] Forms: labels and errors remain visible; controls remain usable on touch.
- [ ] Existing interactions and routes: compare against baseline tests and feature register.
