# ResumeCraft — Implementation Checklist

**Timebox:** 120 minutes  
**Rule:** Complete the critical path before optional polish. Time estimates are targets, not permission to skip security or verification.

## Phase 0 — Project and environment (0–10 min)

- [x] Create/open the Vite React TypeScript project.
- [x] Install only approved dependencies.
- [x] Configure Tailwind CSS.
- [x] Add `.env.example` and `.gitignore`.
- [ ] Create the Supabase project and obtain URL/public key.
- [x] Confirm the app starts locally.

**Dependencies:** None.  
**Completion criteria:** `npm run dev` works and no secrets are committed.

## Phase 1 — Supabase schema and security (10–25 min)

- [ ] Create `public.resumes` table with UUID ID, `user_id`, title, template, JSONB data, timestamps.
- [ ] Enable RLS.
- [ ] Add owner-only SELECT, INSERT, UPDATE, DELETE policies.
- [ ] Configure Supabase Auth email/password settings.
- [ ] Add environment variables locally.
- [ ] Test a basic authenticated database request.

**Dependencies:** Phase 0.  
**Completion criteria:** Authenticated owner can access their own row; unauthorized access is denied.

## Phase 2 — App shell and authentication (25–40 min)

- [ ] Create route structure.
- [ ] Create Supabase client.
- [ ] Implement registration and login forms.
- [ ] Restore session on refresh.
- [ ] Implement logout.
- [ ] Protect dashboard/editor routes.
- [ ] Add loading and error feedback.

**Dependencies:** Phases 0–1.  
**Completion criteria:** User can register/sign in and reach a protected dashboard.

## Phase 3 — Resume data and editor (40–65 min)

- [ ] Define shared TypeScript resume types.
- [ ] Build editor sections: personal information and summary.
- [ ] Build education and skills sections.
- [ ] Build projects, work experience, and certifications sections.
- [ ] Support multiple entries for repeatable sections.
- [ ] Add basic required-field validation.
- [ ] Keep form state in one normalized resume model.

**Dependencies:** Phase 2.  
**Completion criteria:** All seven sections can be entered and represented in typed state.

## Phase 4 — Templates and live preview (65–80 min)

- [ ] Build Professional Classic template.
- [ ] Build Modern Minimal template.
- [ ] Build A4-like live preview.
- [ ] Connect preview to editor state.
- [ ] Omit empty sections.
- [ ] Add template selection and selected state.
- [ ] Add mobile Edit/Preview mode.

**Dependencies:** Phase 3.  
**Completion criteria:** Both templates render the same data and preview updates when fields change.

## Phase 5 — Persistence and dashboard management (80–100 min)

- [ ] Implement create resume.
- [ ] Implement list current user's resumes.
- [ ] Implement load/edit existing resume.
- [ ] Implement update resume.
- [ ] Implement delete with confirmation.
- [ ] Add save/loading/error/success states.
- [ ] Verify data remains after refresh.

**Dependencies:** Phases 1–4.  
**Completion criteria:** User can create at least two resumes, retrieve, edit, and delete their own records.

## Phase 6 — PDF export (100–110 min)

- [ ] Build React PDF document for Classic.
- [ ] Build or adapt PDF document for Modern.
- [ ] Use A4 portrait.
- [ ] Add safe filename.
- [ ] Handle long content/page breaks.
- [ ] Add download success/error feedback.

**Dependencies:** Phase 4 and shared resume types.  
**Completion criteria:** Both templates export readable PDFs from the current resume data.

## Phase 7 — Verification and handoff (110–120 min)

- [ ] Run `npm run build`.
- [ ] Test registration/login/logout.
- [ ] Test create/save/reload/edit/delete.
- [ ] Test RLS with two users.
- [ ] Test both template previews.
- [ ] Test PDF export.
- [ ] Check desktop and mobile layouts.
- [ ] Fix blockers and record known limitations.

**Dependencies:** Phases 0–6.  
**Completion criteria:** Core workflow passes the smoke tests in `TESTING.md`.

## Critical path

Project setup → Supabase schema/RLS → Auth → Typed resume model/editor → Preview/templates → Persistence/dashboard → PDF → Smoke tests.

## If time is running out

Do not add features. Reduce visual polish and prioritize:
1. Authenticated session.
2. Create and save one resume.
3. Retrieve it after refresh.
4. Preview it.
5. Export a PDF.
6. Verify RLS.

Multiple resume management, deletion, and responsive refinements remain required MVP acceptance criteria, but must not be faked or represented as complete if unfinished.

## Phase sign-off

Mark a phase complete only when its completion criteria are verified. Record any skipped item and its reason below.

| Phase | Completed by | Verification | Notes |
|---|---|---|---|
| 0 | AI workshop engineer | `npm run dev`, `npm run typecheck`, `npm run build` passed; no secrets committed | Local scaffold complete; Supabase project creation & credentials pending user setup before Phase 1 live checks |
| 1 |  |  |  |
| 2 |  |  |  |
| 3 |  |  |  |
| 4 |  |  |  |
| 5 |  |  |  |
| 6 |  |  |  |
| 7 |  |  |  |
