# ResumeCraft — Agent and Contributor Rules

These rules are mandatory for AI coding agents and human contributors.

## 1. Read before coding

Before changing any code, read these files in order:

1. `README.md`
2. `PRD.md`
3. `DESIGN_SYSTEM.md`
4. `TECH_STACK.md`
5. `ARCHITECTURE.md`
6. `TASKS.md`
7. `TESTING.md`
8. `DEPLOYMENT.md`

If instructions conflict, stop and report the conflict. Do not silently invent a new requirement. `PRD.md` defines product scope; `DESIGN_SYSTEM.md` defines visual rules; `TECH_STACK.md` and `ARCHITECTURE.md` define implementation boundaries.

## 2. Scope control

- Implement only features explicitly included in the MVP.
- Do not add AI writing, ATS scoring, payments, integrations, admin tools, or custom template builders.
- Do not add dependencies without a clear need.
- Prefer the simplest working implementation.
- If a requested change increases the two-hour scope, identify the trade-off before proceeding.

## 3. Design-system preservation

- Follow `DESIGN_SYSTEM.md` for color, typography, spacing, borders, shadows, and responsive behaviour.
- Reuse components and tokens.
- Do not introduce new colors, gradients, typefaces, or visual patterns without approval.
- Preserve the desktop split editor and mobile Edit/Preview switch.
- Resume previews must look like documents, not dashboard cards.
- Include loading, empty, error, success, and destructive confirmation states where relevant.

## 4. Architecture and code quality

- Use React, Vite, TypeScript, and Tailwind CSS.
- Use Supabase Auth and PostgreSQL; do not implement custom password handling.
- Use the shared typed resume model across editor, preview, database, and PDF export.
- Keep database access in small service functions.
- Keep components focused and readable.
- Avoid unnecessary state-management frameworks and abstractions.
- Do not add an Express server or another backend unless approved.
- Do not create a second source of truth for resume content.

## 5. Security and secrets

- Never expose or commit service-role keys, database passwords, tokens, or private credentials.
- Never place privileged secrets in `VITE_` variables.
- Keep `.env.local` out of version control.
- Enable and test RLS on user-owned tables.
- Never rely only on frontend route guards for data security.
- Do not bypass RLS to make a feature work.
- Do not log passwords, access tokens, or private credentials.

## 6. Data integrity

- Validate and normalize resume data before persistence and rendering.
- Preserve existing user data during edits.
- Do not overwrite a resume with default/empty values when loading fails.
- Show a saved state only after database confirmation.
- Confirm destructive actions.
- Use stable IDs for repeated education, project, experience, and certification entries where practical.

## 7. Testing every phase

After each phase:
1. Run the relevant checks in `TESTING.md`.
2. Run `npm run build`.
3. Verify the affected workflow manually.
4. Fix regressions before starting the next phase.
5. Update `TASKS.md` only when completion criteria are genuinely met.

Do not claim a feature is complete if it has not been tested.

## 8. Change discipline

- Inspect existing files before replacing them.
- Make the smallest coherent change.
- Do not rewrite unrelated components.
- Do not remove existing functionality without approval.
- Keep documentation consistent with actual implementation.
- Report incomplete work, known limitations, and required manual setup honestly.

## 9. Definition of done

A task is complete only when:
- It meets its acceptance criteria.
- It follows the design system and architecture.
- It has no known blocking TypeScript/build errors.
- Relevant tests pass.
- Relevant responsive and security behaviour is checked.
- Documentation is updated if behaviour or setup changed.
