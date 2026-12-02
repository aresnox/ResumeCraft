# ResumeCraft — Testing Plan

## 1. Testing principles

- Test each phase before moving forward.
- Verify real Supabase persistence; local component state alone is not sufficient.
- Test authorization with at least two separate accounts.
- Test the same resume data in the live preview and exported PDF.
- Record failures honestly; do not mark untested functionality as complete.

## 2. Functional test cases

| ID | Test | Expected result |
|---|---|---|
| F-01 | Register with valid email/password | Account created or verification prompt shown |
| F-02 | Register with invalid email/weak password | Clear validation error |
| F-03 | Log in with valid credentials | User reaches dashboard |
| F-04 | Log in with invalid credentials | Error shown; no protected access |
| F-05 | Log out | Session cleared and protected route blocked |
| F-06 | Refresh while authenticated | Session restored |
| F-07 | Create a resume | Resume record created |
| F-08 | Create a second resume | Both records appear in dashboard |
| F-09 | Enter all seven sections | Values appear in preview |
| F-10 | Add multiple education/projects/experience/certifications | Multiple entries render correctly |
| F-11 | Change a form field | Live preview updates without page reload |
| F-12 | Switch templates | Layout changes; content remains |
| F-13 | Save then refresh | Saved data is restored |
| F-14 | Edit an existing resume | Updated values persist |
| F-15 | Cancel delete confirmation | Resume remains |
| F-16 | Confirm delete | Selected resume is removed |
| F-17 | Export PDF | A readable PDF downloads |
| F-18 | Export each template | Correct selected layout is exported |

## 3. Authentication and security tests

| ID | Test | Expected result |
|---|---|---|
| S-01 | Open dashboard while logged out | Redirect to login or show access guard |
| S-02 | Open editor while logged out | Protected route denied |
| S-03 | User A queries resumes | Only User A's records returned |
| S-04 | User B attempts to read User A's row by ID | RLS denies access or returns no row |
| S-05 | User B attempts to update User A's row | No update occurs |
| S-06 | User B attempts to delete User A's row | No deletion occurs |
| S-07 | Attempt insert with mismatched `user_id` | RLS rejects insert |
| S-08 | Inspect client bundle/environment | No service-role key or privileged secret exposed |
| S-09 | Inspect Git status | `.env.local` and secrets are not tracked |

Run cross-user tests using two separate authenticated accounts. Do not rely solely on visual hiding of records.

## 4. Database tests

- [ ] Resume ID is generated and unique.
- [ ] `user_id` is required and references the authenticated owner.
- [ ] `title`, `template`, and `resume_data` are persisted.
- [ ] JSONB payload can be read and parsed.
- [ ] Update changes the stored payload and `updated_at`.
- [ ] Delete removes only the selected owned record.
- [ ] Empty optional sections can be stored and retrieved.
- [ ] Malformed payloads are rejected or safely normalized before rendering.
- [ ] RLS is enabled and policies are active.

## 5. Responsive tests

Test at representative widths, for example:
- Mobile: 360px and 390px.
- Tablet: 768px.
- Desktop: 1280px and 1440px.

Verify:
- [ ] No unintended horizontal overflow on main application screens.
- [ ] Navigation collapses appropriately.
- [ ] Dashboard cards become a readable single-column layout on mobile.
- [ ] Form controls fit the viewport.
- [ ] Editor offers Edit/Preview switching on mobile.
- [ ] A4 preview remains usable through fit-to-width or controlled horizontal scrolling.
- [ ] Buttons and touch targets are usable.
- [ ] Dialogs fit within the viewport.

## 6. PDF export tests

Use at least three data fixtures:

1. **Sparse resume:** name, contact, education, and skills only.
2. **Typical resume:** all sections with one or two entries.
3. **Long resume:** multiple education, project, work, and certification entries with long descriptions.

For each template verify:
- [ ] PDF downloads without runtime error.
- [ ] Page size is A4 portrait.
- [ ] Text is selectable/readable where supported.
- [ ] No content is clipped or overlapped.
- [ ] Long content flows across pages appropriately.
- [ ] Empty sections are omitted.
- [ ] Selected template is reflected in the PDF.
- [ ] Filename is meaningful and safe.
- [ ] PDF content matches the current resume data.

## 7. UI state tests

- [ ] Dashboard loading skeleton appears while fetching.
- [ ] Empty dashboard offers a create-resume action.
- [ ] Database failure displays a useful error and retry path.
- [ ] Save button shows loading while saving.
- [ ] Success message appears only after confirmed save.
- [ ] Delete dialog identifies the destructive action.
- [ ] PDF generation failure displays an actionable message.
- [ ] Form validation is associated with the relevant field.

## 8. Accessibility smoke tests

- [ ] Navigate core flows using keyboard only.
- [ ] Focus indicator is visible.
- [ ] Inputs have associated labels.
- [ ] Icon-only buttons have accessible names.
- [ ] Dialog focus is managed.
- [ ] Status is not communicated by color alone.
- [ ] Contrast is checked against WCAG 2.1 AA targets.

## 9. Build and release checks

Run:

```bash
npm run build
```

Also run configured checks:

```bash
npm run lint
npm run typecheck
```

If optional scripts are not configured, do not claim they passed. Fix all build-blocking errors before deployment.

## 10. Workshop smoke-test sequence

1. Register a new user.
2. Log in.
3. Create a resume with sample data.
4. Select Professional Classic and inspect preview.
5. Save and refresh.
6. Confirm the resume is still present.
7. Edit a field and save again.
8. Switch to Modern Minimal.
9. Download the PDF and inspect it.
10. Create a second resume.
11. Delete one resume after confirmation.
12. Sign in as a second user and verify the first user's resumes are inaccessible.
