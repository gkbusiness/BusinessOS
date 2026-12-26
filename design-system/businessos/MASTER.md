# BusinessOS — UI UX Pro Max Design System

Status: Global theme migration implemented on branch `feat/uipromax-global-redesign-2026-12-26`; visual QA and regression verification pending.
Product: BusinessOS, an integrated B2B business operating system and digital business platform.
Audience: Small-business owners, growing teams, customers, sales and operations staff.
Surfaces: Public landing, platform pages, Experience Center, project/order journeys, authentication, owner/admin/customer portals and workspace.

## Research basis
Applied the open-source UI UX Pro Max design intelligence for the hybrid product category **SaaS (General) + B2B Service**. The selected direction is **Minimalism & Swiss Style**, with restrained Bento grouping for complex capability discovery and data-dense workspace screens. This is a new coherent theme for BusinessOS, not a pixel-for-pixel copy of another company's product.

## Design system
- Primary: `#0F172A` (trust navy); hover: `#1E293B`.
- CTA/accent: `#0369A1`; hover: `#075985`.
- Positive: `#0F766E`; destructive: `#B91C1C`; warning: `#A16207`.
- Canvas: `#F8FAFC`; surfaces: `#FFFFFF`; muted surface: `#F1F5F9`.
- Text: `#0F172A`; secondary: `#64748B`; border: `#E2E8F0`; strong border: `#CBD5E1`.
- Typography: Space Grotesk for headings/display; DM Sans for body, forms and controls.
- Shape: 8px compact controls, 12px controls, 16px cards, 22px large surfaces.
- Elevation: restrained slate shadows; use borders and spacing before shadows.
- Motion: 160–220ms feedback, contextual easing, no layout-shifting animation; honor reduced-motion and reduced-transparency.
- Navigation: horizontal top navigation on desktop; compact, operable mobile navigation; no permanent sidebar.
- Responsive targets: 375/390px phone, 768px tablet, 1024px laptop, 1440px desktop.

## UX and implementation rules
1. Preserve every existing route, form, ID, data attribute, JavaScript hook, API contract and business workflow.
2. Reuse semantic tokens; do not add a parallel theme system or scatter new hard-coded colors.
3. Use one clear primary action per section; secondary actions remain outlined or quiet.
4. Inputs retain visible labels, clear validation, visible focus and 16px minimum mobile text.
5. Touch targets should be at least 44×44px where practical.
6. No emoji as structural icons; use existing icons or SVG/vector assets.
7. Text, chips, badges and long identifiers must wrap without clipping at narrow widths or zoom.
8. Maintain keyboard focus, skip links, semantic landmarks and accessible names.
9. Motion communicates state/hierarchy and respects `prefers-reduced-motion`.
10. Keep demo/sample data explicitly labelled; never add fabricated reviews, customer logos, metrics or capability claims.
11. Preserve industry-specific styling inside embedded website demos; the global BusinessOS shell must not flatten customer demo themes.

## Implementation map
- `assets/uiux-pro-max.css`: core UI UX Pro Max tokens and shared primitives.
- `assets/ui-polish.css`: global theme tokens and overrides for public pages and portals.
- `assets/design-system-refinement.css`: final shared overrides for pages with the refinement layer.
- `design-system/businessos/tokens.css`: canonical semantic token reference.
- `design-system/businessos/pages/landing.md`: landing composition and content constraints.

## Validation checklist
- [ ] 375px phone: no horizontal overflow; menus, forms and CTAs remain operable.
- [ ] 768px tablet: grids collapse in reading order.
- [ ] 1024px and 1440px: max-width and spacing remain balanced.
- [ ] Keyboard: visible focus, logical tab order and working skip links.
- [ ] Motion/transparency: reduced-motion and reduced-transparency preferences respected.
- [ ] Forms: labels, errors and entered values remain visible.
- [ ] Existing routes, language switching, forms, API hooks and workspace interactions pass regression tests.
- [ ] Visual screenshot review completed across public, workspace, Experience Center and portal page families.
