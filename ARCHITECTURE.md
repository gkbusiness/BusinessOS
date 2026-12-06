# Technical architecture direction

## Start simple
Use a modular monolith initially. Separate modules by domain, but deploy fewer services until scale and team needs justify separation.

## Logical layers
1. Presentation: public site, admin, customer, staff and Experience Center interfaces.
2. API/application: authentication, authorization, validation, workflows and orchestration.
3. Domain modules: CRM, projects, billing, website studio, AI, academy, growth and analytics.
4. Infrastructure: database, object storage, queue, email, search, monitoring, backups and model runtime.

## Candidate stack (not a final decision)
- Frontend: HTML/CSS/JavaScript for first static foundation; React only when component complexity warrants it.
- Backend: Python/FastAPI or Node.js.
- Database: PostgreSQL for production; SQLite only for local prototype.
- AI: local model runtime on suitable PC/server; retrieval over curated documentation.
- Version control: Git and GitHub.

## Deployment boundaries
GitHub Pages can publish static files. It cannot run a private database, server-side authentication, background jobs or local LLM inference. Deploy backend and database separately. Evaluate free-tier limits, data location, backups, uptime, security and future cost before choosing a provider.

## API keys
All secrets belong on the server, never in frontend JavaScript or GitHub Pages files.
