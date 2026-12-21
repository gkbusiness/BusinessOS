# Requirements register

Use one row per independently testable requirement. Expand the register as implementation starts.

| ID | Area | Requirement | Initial status | Acceptance evidence |
|---|---|---|---|---|
| BOS-001 | Brand | Product name is BusinessOS | Approved direction | Brand review |
| BOS-002 | Navigation | No permanent left sidebar | Approved direction | Desktop/mobile review |
| BOS-003 | Localization | Full Hindi and English support | Planned | Translation coverage report |
| BOS-004 | UI | Responsive top navigation and mobile navigation | Foundation prototype | Device tests |
| BOS-005 | Design | Shared design tokens and component library | Planned | Component catalogue |
| BOS-006 | Identity | Secure signup/login/session lifecycle | Planned | Auth and security tests |
| BOS-007 | Access | Owner/Admin/Customer/Staff scoped permissions | Planned | Permission matrix tests |
| BOS-008 | Tenancy | Strict tenant data isolation | Planned | Cross-tenant security tests |
| BOS-009 | Customer | Customer portal and project tracking | Planned | End-to-end workflow tests |
| BOS-010 | Admin | Scoped admin control center and audit | Planned | Role and audit tests |
| BOS-011 | Staff | Assigned-work workspace | Planned | Permission/workflow tests |
| BOS-012 | Website | Website Studio and publishing lifecycle | Planned | Published-site acceptance tests |
| BOS-013 | Experience | Demo registry and quality gates | Planned | L5 review record |
| BOS-014 | CRM | Lead capture and customer pipeline | Planned | CRM workflow tests |
| BOS-015 | Billing | Quotes, invoices and provider integration | Planned | Provider sandbox and reconciliation tests |
| BOS-016 | AI | Model gateway and specialist agents | Planned | Evaluation benchmark |
| BOS-017 | AI | Verified knowledge retrieval with citations | Planned | Grounding evaluation |
| BOS-018 | Growth | Authorized lead discovery and content workflows | Planned | API permission review |
| BOS-019 | Sales | Ethical sales preparation and follow-up | Planned | Content approval |
| BOS-020 | Academy | Separate internal and customer learning spaces | Planned | Access-boundary tests |
| BOS-021 | Motion | Motion profiles and reduced-motion support | Planned | Accessibility/performance tests |
| BOS-022 | Security | Audit, rate limits, backups and incident process | Planned | Security review and restore drill |
| BOS-023 | Privacy | Consent, export and deletion workflows | Planned | Data lifecycle tests |
| BOS-024 | Enterprise | Multi-branch, integrations and reporting | Planned | Enterprise acceptance suite |
| BOS-025 | Governance | Feature flags, release approvals and rollback | Planned | Release drill |

## Status policy
Do not move a requirement to Functional without implementation evidence. Do not move it to Tested without test results. Do not move it to Released without approval and a version.

## Public website acceptance requirements (Point 1)

| ID | Area | Requirement | Status | Acceptance evidence |
|---|---|---|---|---|
| PUB-001 | Public website | Home, About, Platform, Solutions and Industries pages/sections | Implemented | `index.html`; static validation |
| PUB-002 | Public website | Honest pricing, portfolio and Experience Center availability states | Implemented | No fabricated prices, testimonials or customer work |
| PUB-003 | Public website | Hindi and English language switching | Implemented | `app.js`, `public-pages.js`; human proofreading pending |
| PUB-004 | Public website | Responsive desktop and mobile navigation | Implemented | `index.html`, `styles.css`, `app.js`; device QA pending |
| PUB-005 | Public website | Help Center and product FAQ | Implemented (static) | `help/index.html`; no ticket backend |
| PUB-006 | Public website | Journal / educational resources | Implemented (static) | `blog/`; no CMS |
| PUB-007 | Public website | Project enquiry and website feedback | Functional (public) | GitHub issue forms; no private CRM persistence |
| PUB-008 | Legal | Privacy, Terms, Service, Refund and Data Lifecycle documents | Drafted | Qualified legal review and verified business details required |
| PUB-009 | SEO | Metadata, canonical, structured data, sitemap, robots and 404 | Implemented foundation | Static validation; custom domain must be reverified |
| PUB-010 | Accessibility | Semantic structure, skip link, focus visibility and reduced motion | Foundation implemented | Full keyboard, screen-reader, contrast and device audit pending |
| PUB-011 | Identity | Registration and login from public site | Deferred to Point 2 | Real Supabase Auth and session tests required |
| PUB-012 | Release | Public website production release | Not Released | Browser/device QA, legal review, deployment verification and approval |

See `PUBLIC-WEBSITE-CHECKLIST.md` for the full implementation and release-blocker record.
