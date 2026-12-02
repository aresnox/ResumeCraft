# ResumeCraft — Product Requirements Document

**Version:** 1.1  
**Status:** Approved MVP baseline  
**Delivery constraint:** Two-hour AI-assisted full-stack workshop

## 1. Product overview

ResumeCraft is a responsive web application that helps college students, fresh graduates, and first-time job seekers create, edit, save, manage, preview, and download professional resumes without design or coding experience.

**Product promise:** A user can enter their details, choose a professional layout, save the resume, and download an A4 PDF through a guided workflow.

## 2. Problem statement

Students and fresh graduates often lack resume-design experience and are unsure how to structure their education, skills, projects, and limited work experience. Manual formatting is time-consuming and can produce inconsistent documents. ResumeCraft provides a simple, structured workflow and professional templates so users can present their qualifications clearly.

## 3. Product objectives

1. Provide email/password account registration and login.
2. Let each user create and manage multiple resumes.
3. Capture seven resume content areas in structured forms.
4. Offer two professional templates.
5. Update the preview from the current form state.
6. Persist resume data securely in Supabase PostgreSQL.
7. Export a readable A4 PDF.
8. Support desktop, tablet, and mobile use.

**Primary success outcome:** An authenticated user can create a resume, preview it, save it, retrieve it after refresh, and download it as a PDF.

## 4. Target audience

- College and university students applying for internships.
- Fresh graduates applying for entry-level roles.
- Engineering and other technical students showcasing projects and skills.
- First-time job seekers with limited resume-building experience.

## 5. User stories

| ID | User story | Priority |
|---|---|---|
| US-01 | As a new user, I can register with email and password. | Must |
| US-02 | As a returning user, I can log in and log out. | Must |
| US-03 | As an authenticated user, I can see my resumes on a dashboard. | Must |
| US-04 | I can create more than one resume. | Must |
| US-05 | I can enter personal information and a professional summary. | Must |
| US-06 | I can add education, skills, projects, work experience, and certifications. | Must |
| US-07 | I can choose either of the two templates. | Must |
| US-08 | I can see a preview update as I edit. | Must |
| US-09 | I can save and retrieve my resume data. | Must |
| US-10 | I can edit an existing resume. | Must |
| US-11 | I can delete my own resume after confirmation. | Must |
| US-12 | I can download my resume as an A4 PDF. | Must |
| US-13 | I can use the main workflow on mobile and desktop. | Must |

## 6. Functional requirements

### FR-01 — Authentication
- Register and log in with email and password using Supabase Auth.
- Support logout and persistent authenticated sessions.
- Show validation, loading, and authentication error states.
- Protect dashboard and editor routes.
- If email confirmation is enabled in Supabase, show a clear verification-pending state.

### FR-02 — Dashboard
- Show only the authenticated user's resumes.
- Display resume title and last-updated date.
- Provide create, edit, preview, download, and delete actions where implemented.
- Show an empty state when the user has no resumes.
- Show loading and recoverable error states.

### FR-03 — Resume creation and content
A resume contains:
- **Personal information:** full name, professional title, email, phone, location, LinkedIn URL (optional), portfolio/GitHub URL (optional).
- **Professional summary:** short introduction.
- **Education:** institution, qualification/degree, field of study, start year, end year, grade/CGPA (optional).
- **Skills:** list of technical and soft skills.
- **Projects:** name, description, technologies, URL (optional).
- **Work experience:** job title, company, start date, end date or present, responsibilities.
- **Certifications:** name, issuing organization, issue date, credential URL (optional).

Repeated sections must support zero or more entries. Users may leave non-applicable sections empty.

### FR-04 — Editing and saving
- Load an existing resume into the editor.
- Save new and changed content to the database.
- Keep the selected template with the resume.
- Provide visible save status and error feedback.
- Do not imply a save succeeded until the database confirms it.

### FR-05 — Deletion
- Ask for confirmation before deleting.
- Delete only the selected user's record.
- Update the dashboard after confirmed deletion.

### FR-06 — Templates
- **Professional Classic:** traditional, restrained, clear section hierarchy.
- **Modern Minimal:** contemporary typography and restrained indigo accents.
- Both templates render the same underlying resume data.
- Persist the selected template identifier.

### FR-07 — Live preview
- Reflect form state in the preview without requiring a page reload.
- Render populated sections and omit empty sections cleanly.
- Keep A4-like proportions and readable typography.
- On small screens, provide an Edit/Preview mode switch rather than compressing both panes.

### FR-08 — Persistence and authorization
- Store each resume with a unique ID and authenticated owner ID.
- Persist content and template selection.
- Enable PostgreSQL Row Level Security (RLS).
- Enforce owner-only select, insert, update, and delete policies.

### FR-09 — PDF export
- Generate a PDF using React PDF.
- Match the selected template and current saved/current editor data.
- Use A4 page size and portrait orientation.
- Use a meaningful filename.
- Display success or failure feedback.

### FR-10 — Responsive interface
- Support modern desktop, tablet, and mobile browsers.
- Keep forms and controls usable at narrow widths.
- Use a single-column dashboard on mobile.
- Switch the editor between Edit and Preview modes on mobile.

## 7. Non-functional requirements

| Area | Requirement |
|---|---|
| Security | Supabase Auth; RLS on user-owned data; no secrets in client code |
| Privacy | Users can access only their own resume records |
| Performance | Keep initial screens lightweight; target under ~3 seconds on a normal connection |
| Reliability | Confirm database writes before showing saved status |
| Usability | Guided forms, clear labels, useful empty/error states |
| Compatibility | Current versions of major browsers |
| Responsiveness | Usable desktop, tablet, and mobile layouts |
| Maintainability | Reusable components and typed resume data |
| Accessibility | Semantic controls, keyboard access, visible focus, sufficient contrast |

## 8. Application screens

1. **Landing page:** product proposition, feature summary, template preview, sign-in and registration actions.
2. **Login:** email, password, validation, loading and error states.
3. **Registration:** email, password, confirmation/verification feedback.
4. **Dashboard:** resume list, create action, edit/preview/download/delete actions, empty/loading/error states.
5. **Resume editor:** sectioned form on the left and A4 live preview on the right on desktop.
6. **Template selection:** two realistic document previews and selected state.
7. **PDF preview/export:** document preview, A4 indication, filename, download and error/success feedback.

## 9. User flows

### Registration/login
Landing → Register or Login → Supabase Auth → Dashboard. If email confirmation is enabled, registration may first lead to a verification-pending message.

### Create resume
Dashboard → Create Resume → Enter title and resume content → Choose template → Preview → Save → Dashboard or continue editing.

### Edit resume
Dashboard → Select resume → Load saved data → Edit fields/template → Preview → Save changes.

### Delete resume
Dashboard → Delete → Confirmation dialog → Confirm → Database deletion → Updated dashboard.

### Export PDF
Editor or dashboard → Preview/Export → Generate A4 PDF → Download → Success feedback.

## 10. Acceptance criteria

| ID | Acceptance criterion |
|---|---|
| AC-01 | A valid user can register; invalid credentials produce a useful error. |
| AC-02 | A registered user can log in and log out. |
| AC-03 | Unauthenticated users cannot access protected screens. |
| AC-04 | Dashboard displays only the current user's resumes. |
| AC-05 | User can create at least two distinct resumes. |
| AC-06 | All seven content sections can be entered; repeated sections accept multiple entries. |
| AC-07 | Both templates render the same resume data in their respective layouts. |
| AC-08 | Editing a field updates the preview without a full page reload. |
| AC-09 | A confirmed save remains available after refresh and re-login. |
| AC-10 | Existing resume data loads into the editor and can be updated. |
| AC-11 | Deletion requires confirmation and removes only the user's selected record. |
| AC-12 | A valid resume exports to a readable A4 PDF using the selected template. |
| AC-13 | Main workflows are usable on mobile and desktop. |
| AC-14 | RLS prevents one authenticated user from reading or modifying another user's resumes. |

## 11. MVP scope

**Included**
- Email/password registration, login, logout, and protected routes.
- Dashboard and empty state.
- Create, edit, and delete multiple resumes.
- All seven resume content sections.
- Two predefined templates.
- Live preview.
- Supabase PostgreSQL persistence.
- A4 PDF export.
- Responsive core screens.
- Basic loading, success, validation, and error states.

**Implementation simplifications**
- One `resumes` table with a JSONB `resume_data` column.
- No custom authentication server; use Supabase Auth.
- No custom backend server unless a demonstrated requirement emerges.
- Fixed template layouts; no drag-and-drop design editor.
- Simple form-based editing.
- No autosave requirement; provide an explicit Save action and truthful save status.

## 12. Out of scope

- AI resume writing or scoring.
- ATS scoring or keyword optimization.
- Cover-letter generation.
- Job-board or LinkedIn integration.
- Payments, subscriptions, and premium tiers.
- User-created templates or drag-and-drop layout editing.
- Resume analytics and admin dashboard.
- Social sharing and collaboration.

## 13. Success metrics

Workshop validation targets:
- 100% of scripted valid test resumes can be saved and retrieved.
- 100% of valid sample resumes can be exported to PDF.
- At least 90% of test users complete the core create → save → preview → export flow.
- No cross-user data access in authorization tests.
- Main screens remain usable at desktop and mobile viewport sizes.

These are workshop acceptance targets, not claims of measured production performance.

## 14. Development constraints

- Total build time: two hours.
- Team: first-semester engineering students using AI-assisted development.
- Use the approved stack in `TECH_STACK.md`.
- Prefer managed Supabase capabilities over custom infrastructure.
- Keep data models, state management, and components simple.
- Do not add features outside this PRD.
- Complete the critical end-to-end path before visual polish.
- Verify every phase using `TASKS.md` and `TESTING.md`.

## 15. Definition of done

The MVP is done when a user can register/login, create multiple resumes, fill the supported sections, select either template, see a live preview, save and retrieve data, edit and delete their own resumes, and download a readable A4 PDF, with RLS and responsive behaviour verified.
