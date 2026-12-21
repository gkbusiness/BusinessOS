# BusinessOS Design System

BusinessOS uses an original, green-led visual language informed by the craft, clarity and interaction quality of Apple, Stripe, Linear, Vercel, Microsoft, Figma and Notion. References are principles only; do not copy proprietary layouts, assets or UI.

## Brand foundations

- Primary brand: deep business green `#16834B`; strong green `#106B3C`; soft green surface `#E8F5EC`; lime/green highlight used sparingly.
- Light-first premium SaaS with an optional dark theme; warm off-white/white surfaces, deep green-tinted typography, quiet neutral borders and restrained shadows.
- Green is the primary action and state color. Avoid blue/violet as the default brand accent.
- Manrope display typography and DM Sans interface typography with system fallbacks.
- Consistent spacing, compact metadata, clear hierarchy, generous content whitespace and strong contrast.

## Navigation and page structure

- Desktop uses horizontal top navigation and contextual horizontal tabs. No permanent desktop left sidebar.
- Mobile uses adaptive navigation, horizontally scrollable contextual tabs where appropriate and touch-friendly controls.
- Page layouts share consistent headers, breadcrumbs, content widths, action placement, forms, tables, empty states and feedback patterns.
- Do not create a separate visual language for each of the 561 pages; use shared primitives and domain-specific page templates.

## Interaction and accessibility

- Motion communicates hierarchy/state, avoids layout shifts, respects `prefers-reduced-motion` and is tested on mid-range Android devices.
- Semantic landmarks, keyboard-operable controls, visible focus, accessible names, labels, contrast, zoom and responsive behavior are required.
- Tabs follow the WAI-ARIA keyboard interaction pattern; active state is communicated visually and programmatically.
- Every control must work or be visibly disabled with a reason. Never fabricate data or success states.

## Responsive and theme tokens

- Keep the existing CSS custom-property system and green brand tokens as the source of truth.
- Preserve readable layouts at phone, tablet and desktop widths; tables may scroll within their own region.
- Dark mode must preserve green identity, readable contrast and visible focus.

Reference sites: https://www.apple.com/ https://stripe.com/ https://linear.app/ https://vercel.com/ https://www.microsoft.com/ https://www.figma.com/ https://www.notion.com/
