# Point 1 — Public BusinessOS Website

This checklist is the acceptance record for the public website workstream. A section appearing on the page does not mean its underlying service is live.

| ID | Requirement | Current status | Evidence / remaining work |
|---|---|---|---|
| PUB-01 | Home / product overview | In Development | Responsive landing page and truthful illustrative preview; browser/device QA pending |
| PUB-02 | About BusinessOS | In Development | Product purpose and principles section; copy review pending |
| PUB-03 | Platform and services overview | In Development | Six capability cards; no live application modules yet |
| PUB-04 | Industries | In Development | Four planned industry descriptions; workflow templates not implemented |
| PUB-05 | Pricing | In Development | Honest unavailable-state; approved plans, entitlements and prices not published |
| PUB-06 | Portfolio | In Development | Explicitly says verified customer work is not yet published |
| PUB-07 | Experience Center | In Development | Concept gallery only; interactive builder and demo engine not implemented |
| PUB-08 | Contact / project enquiry | Planned | No persistent contact form or configured business contact channel; GitHub project link only |
| PUB-09 | FAQ / Help | In Development | Static FAQ; searchable help centre and support tickets not implemented |
| PUB-10 | Blog / resources | Planned | No published article CMS or resource library |
| PUB-11 | Register / Login | Planned | Must be implemented with real Supabase Auth in the identity workstream |
| PUB-12 | Legal pages | Planned | Privacy, terms, refunds, ownership/handover and data policies require drafting and review before collection/payment |
| PUB-13 | Hindi / English | In Development | Working language toggle currently translates navigation and hero only; full-page translation coverage required |
| PUB-14 | SEO and sharing metadata | In Development | Description and Open Graph basics present; canonical, sitemap, robots, structured data and page-level SEO review pending |
| PUB-15 | Responsive navigation | In Development | Desktop top nav, mobile menu and bottom nav authored; real-device testing pending |
| PUB-16 | Accessibility | In Development | Skip link, focus styles, semantic landmarks and reduced-motion support; keyboard/screen-reader/contrast testing pending |
| PUB-17 | Theme | Functional (local) | Light/dark preference stored locally; cross-browser verification pending |
| PUB-18 | Motion | Functional (basic) | Reveal animation with reduced-motion fallback; performance and browser QA pending |
| PUB-19 | Contact, signup and checkout claims | Not implemented | No false submission, registration, payment or integration success states shown |
| PUB-20 | Production release | Planned | Requires complete acceptance, accessibility/security review, Pages deployment and approval |

## Point 1 exit gate

Do not start Point 2 until the public website requirements above are either completed or explicitly accepted as deferred dependencies. At minimum:
- Finish complete Hindi and English translation coverage.
- Add real contact/enquiry persistence only after backend and spam/rate-limit controls exist.
- Draft and review legal pages before collecting account or customer data.
- Add approved pricing, verified portfolio content and published help/blog content only when real.
- Complete Android/mobile and desktop browser QA, keyboard navigation, accessibility, SEO and link checks.
- Verify GitHub Pages deployment and rollback path.

The website must remain truthful: concept art is not a customer case study; planned modules are not live features; no demo metrics, testimonials, payment confirmations or fabricated business details.
