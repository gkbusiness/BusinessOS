# BusinessOS Architecture

Start with a modular monolith and clear domain boundaries; avoid premature microservices. Separate the static public frontend from authenticated app surfaces and privileged backend operations.

Layers: (1) Experience — Public website, Admin, Customer, Staff, Website Studio, Experience Center. (2) Applications — CRM, projects, orders, quotations, billing, support, booking, marketing, academies, automation. (3) Shared services — identity, tenancy, permissions, localization, notifications, search, files, billing, configuration, audit. (4) Data — PostgreSQL, migrations, constraints, indexes, tenant ownership, RLS. (5) Integrations — email, payments, AI, analytics, storage. (6) Operations — logs, metrics, backups, restore, rate limits, secrets and release controls.

Candidate stack: semantic HTML/CSS/JS for public static site; React + TypeScript + Vite for complex app surfaces only when justified. Supabase PostgreSQL/Auth/Storage/Edge Functions as candidate backend. GitHub Pages is static hosting only. Use dev/staging/prod separation, migrations and tests.

Every tenant-owned record needs explicit ownership. Membership and role checks must be enforced server-side and in database policies. Never trust a browser-supplied tenant ID without membership verification. Secrets are server-side only. Privileged operations require validation, authorization, rate limits and audit events.

Flat root preferred for directly uploadable website files. Backend platforms may require their own conventions; document them instead of forcing insecure layouts.