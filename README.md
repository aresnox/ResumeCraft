# ResumeCraft

A responsive, full-stack resume builder for students and fresh graduates. Users can register, manage multiple resumes, enter structured career information, preview one of two professional templates, save their work, and export a PDF.

> **Workshop constraint:** The initial implementation is scoped for a two-hour AI-assisted workshop. Build the smallest reliable end-to-end workflow first. Do not add features that are not required by the MVP.

## Product goals

- Make resume creation approachable for first-time job seekers.
- Support multiple saved resumes per authenticated user.
- Provide two consistent, readable templates.
- Keep editing and previewing straightforward.
- Produce a usable A4 PDF.

## MVP features

- Email/password registration, login, logout, and protected routes.
- User dashboard with empty, loading, and error states.
- Create, view, edit, and delete multiple resumes.
- Personal information, professional summary, education, skills, projects, work experience, and certifications.
- Two templates: **Professional Classic** and **Modern Minimal**.
- Live preview from the current form state.
- Persist resume data in Supabase PostgreSQL.
- Export the selected template to PDF.
- Responsive desktop, tablet, and mobile layouts.

## Approved technology

React, Vite, TypeScript, Tailwind CSS, Supabase (Auth and PostgreSQL), React PDF, and Vercel. See [TECH_STACK.md](./TECH_STACK.md).

## Getting started

### Prerequisites

- Node.js LTS and npm.
- A GitHub account.
- A Supabase project.
- A Vercel account for deployment.
- The repository cloned locally.

### Setup

1. Clone the repository and enter its directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a local environment file:

   ```bash
   cp .env.example .env.local
   ```

4. Add the Supabase project URL and public anon/publishable key to `.env.local`. Never place a service-role key in frontend environment variables.
5. Apply the database schema and Row Level Security policies documented in [ARCHITECTURE.md](./ARCHITECTURE.md).
6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open the local URL printed by Vite.

> The repository must contain `.env.example` with placeholder values only. Do not commit `.env.local`.

## Development commands

The following scripts should be present in `package.json`:

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check/build the production app |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run lint checks, if configured |
| `npm run typecheck` | Run TypeScript checks, if configured |

If lint or typecheck scripts are not configured, add them only when time permits; `npm run build` remains mandatory.

## Project documentation

Read these files before implementing features:

- [PRD.md](./PRD.md) — product scope and acceptance criteria.
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — visual rules and responsive behaviour.
- [TECH_STACK.md](./TECH_STACK.md) — approved tools and dependencies.
- [ARCHITECTURE.md](./ARCHITECTURE.md) — application structure, data, and security.
- [AGENTS.md](./AGENTS.md) — mandatory development rules.
- [TASKS.md](./TASKS.md) — implementation sequence and completion gates.
- [TESTING.md](./TESTING.md) — verification plan.
- [DEPLOYMENT.md](./DEPLOYMENT.md) — GitHub, Supabase, and Vercel setup.

## Scope discipline

The workshop deliverable is a working path from authentication to resume creation, database persistence, preview, and PDF download. AI writing, ATS scoring, payments, integrations, and advanced template customization are out of scope. See [PRD.md](./PRD.md).
