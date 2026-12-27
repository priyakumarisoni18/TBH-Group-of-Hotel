# THB Group of Hotels documentation

Start with [PRD.md](./PRD.md) for product scope, [ARCHITECTURE.md](./ARCHITECTURE.md) for the application flow, and [Setup.md](./Setup.md) to run the project.

## Core references

- [PRD.md](./PRD.md) — goals, users, requirements, and scope boundaries.
- [DESIGN.md](./DESIGN.md) — visual system, pages, responsive behavior, and UX conventions.
- [ARCHITECTURE.md](./ARCHITECTURE.md) — frontend, Supabase, Edge Function, and service boundaries.
- [DATABASE.md](./DATABASE.md) — schema, constraints, indexes, roles, and row-level security.
- [API.md](./API.md) — booking request endpoint contract and responses.
- [AGENTS.md](./AGENTS.md) — repository guidance for coding agents and contributors.

## Working guides

- [Project Implementation.md](./Project%20Implementation.md) — implementation status and delivery phases.
- [Setup.md](./Setup.md) — local development and Supabase deployment setup.
- [Feature Development.md](./Feature%20Development.md) — safe workflow for adding features.
- [Authentication & Security.md](./Authentication%20%26%20Security.md) — admin access, secrets, and security rules.
- [MCP Connection.md](./MCP%20Connection.md) — MCP integration status and future connection guidance.
- [Integrations.md](./Integrations.md) — Supabase, Resend, hosting, and payment integration status.
- [Testing & QA.md](./Testing%20%26%20QA.md) — validation checklist and known testing gaps.
- [Debugging.md](./Debugging.md) — common local and backend troubleshooting steps.

## Current implementation status

The website UI and Supabase-backed booking flow are implemented in the repository. The Supabase project, production secrets, database migration deployment, Resend sender verification, and admin user still need to be configured before real requests can be accepted or reviewed. Requests are enquiries, not automatically confirmed reservations.
