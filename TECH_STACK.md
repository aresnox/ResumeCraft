# ResumeCraft — Technology Stack

## 1. Approved stack

| Layer | Approved technology | Responsibility |
|---|---|---|
| UI framework | React | Component-based interface |
| Build/dev server | Vite | Local development and production bundling |
| Language | TypeScript | Typed application and resume data |
| Styling | Tailwind CSS | Utility-based responsive styling |
| Backend platform | Supabase | Managed backend services |
| Database | PostgreSQL via Supabase | Persistent user and resume data |
| Authentication | Supabase Auth | Email/password identity and sessions |
| PDF generation | React PDF (`@react-pdf/renderer`) | Client-side PDF document rendering |
| Hosting | Vercel | Frontend deployment and preview builds |
| Source control | Git + GitHub | Versioning and collaboration |

## 2. Responsibilities and boundaries

### React + Vite + TypeScript
- Render routes, forms, dashboard, templates, and preview.
- Keep shared data models typed.
- Keep form state separate from persistence operations.
- Use the same normalized resume data for HTML preview and PDF rendering.

### Tailwind CSS
- Implement tokens and responsive layout from `DESIGN_SYSTEM.md`.
- Avoid inline one-off visual styles unless needed for dynamic values.
- Do not introduce a second styling framework.

### Supabase Auth
- Register, sign in, sign out, and restore sessions.
- Use the Supabase client in the browser with the public anon/publishable key.
- Do not implement custom password storage or a custom authentication server.

### Supabase PostgreSQL
- Store resume metadata and content.
- Use a JSONB column for the structured resume payload during the MVP.
- Enforce ownership with Row Level Security.
- Use database constraints and timestamps where appropriate.

### React PDF
- Render a PDF from the normalized resume data and selected template.
- Use A4 portrait pages.
- Keep the PDF layout aligned with the visual template system.
- Handle long content and page breaks deliberately.

### Vercel
- Host the Vite frontend.
- Configure environment variables per deployment environment.
- Use preview deployments for pull requests when available.

## 3. Runtime dependencies

Keep dependencies minimal. The implementation is expected to use:

| Package | Purpose |
|---|---|
| `react` | UI runtime |
| `react-dom` | Browser rendering |
| `vite` | Build tool/dev server |
| `typescript` | Static typing |
| `tailwindcss` | Styling |
| `@supabase/supabase-js` | Supabase client |
| `@react-pdf/renderer` | PDF generation |
| `react-router-dom` | Client-side routing, if multi-route navigation is used |
| `lucide-react` | Lucide icon components |

Development tooling may include `@vitejs/plugin-react`, ESLint, and TypeScript tooling. Add only what the project needs.

> Exact package versions are selected and locked in `package-lock.json` during setup. Do not invent version numbers in documentation.

## 4. Environment variables

Required client-side variables:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY
```

The Supabase anon/publishable key is designed for browser use when RLS is correctly configured. Never expose `service_role`, database passwords, access tokens, or other privileged secrets in `VITE_` variables or committed files.

## 5. Data contract

Use a shared TypeScript `Resume` model with:
- `id`
- `user_id`
- `title`
- `template`
- `resume_data`
- `created_at`
- `updated_at`

The `resume_data` object contains:
- `personalInfo`
- `professionalSummary`
- `education[]`
- `skills[]`
- `projects[]`
- `workExperience[]`
- `certifications[]`

Optional fields may be omitted or represented as empty values consistently. Validate before persistence and PDF export.

## 6. Approved implementation choices

- Use Supabase directly from the frontend for the MVP; Supabase Auth and RLS provide the required security boundary.
- Do not add Express or a separate Node API unless a real server-only requirement is identified and approved.
- Do not use a second database.
- Do not add a global state library unless local React state/context becomes demonstrably insufficient.
- Do not add an AI API to the MVP.
- Keep the package list small to protect the two-hour delivery target.
