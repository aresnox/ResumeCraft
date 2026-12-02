# ResumeCraft — Deployment Guide

## 1. Deployment overview

- **Source control:** GitHub
- **Backend and database:** Supabase
- **Frontend hosting:** Vercel
- **Build output:** Vite `dist/` directory

## 2. GitHub setup

1. Create a GitHub repository for ResumeCraft.
2. Initialize Git locally if not already initialized.
3. Ensure `.gitignore` excludes:
   - `node_modules/`
   - `dist/`
   - `.env`
   - `.env.local`
   - `.env.*.local`
4. Commit `.env.example` with placeholder values only.
5. Push the project to GitHub.
6. Use feature branches or small commits for team changes.
7. Never commit credentials, database passwords, service-role keys, or real user data.

Suggested commit sequence:
- `chore: initialize Vite React TypeScript app`
- `feat: configure Supabase and authentication`
- `feat: implement resume editor and preview`
- `feat: persist resume records`
- `feat: add PDF export`
- `test: verify MVP workflows`

## 3. Supabase setup

1. Create a Supabase project.
2. Select a project region appropriate for the expected users.
3. Open Project Settings → API (or the current API keys section).
4. Copy the project URL and public anon/publishable key.
5. Configure email/password authentication.
6. Decide whether email confirmation is enabled; the UI must handle the chosen setting.
7. Create the `public.resumes` table as specified in `ARCHITECTURE.md`.
8. Enable Row Level Security.
9. Apply owner-only SELECT, INSERT, UPDATE, and DELETE policies.
10. Test with two separate user accounts before launch.

### Database security checklist

- [ ] RLS enabled on `public.resumes`.
- [ ] SELECT policy restricts rows to `auth.uid() = user_id`.
- [ ] INSERT policy checks `user_id = auth.uid()`.
- [ ] UPDATE policy checks ownership in both `USING` and `WITH CHECK`.
- [ ] DELETE policy restricts to the owner.
- [ ] No service-role key is used in the frontend.
- [ ] Cross-user access tests pass.

## 4. Environment variables

Create `.env.local` locally:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY
```

Create `.env.example` with the same variable names and placeholder values.

### Important security distinction

The Supabase anon/publishable key is intended for browser clients when RLS is correctly configured. The service-role key bypasses RLS and is privileged. Never put it in a `VITE_` variable, frontend code, GitHub, or a publicly accessible build.

## 5. Vercel deployment

1. Sign in to Vercel.
2. Select **Add New → Project**.
3. Import the ResumeCraft GitHub repository.
4. Confirm the framework is detected as Vite.
5. Set the build command to `npm run build`.
6. Set the output directory to `dist`.
7. Add the environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
8. Deploy.
9. Open the production URL and test authentication, database access, and PDF download.

For a client-side routed application, add a Vercel rewrite so application routes resolve to `index.html` if direct navigation or refresh otherwise returns a 404.

## 6. Supabase Auth URL configuration

In Supabase Authentication URL configuration:
- Set the Site URL to the production Vercel domain.
- Add local development URL(s) to the redirect allowlist where required.
- Add the production URL and any preview URL patterns needed for the chosen workflow.
- Verify email confirmation links return users to the intended application route.

Use the exact deployed domain; do not leave a temporary preview URL as the production Site URL.

## 7. Post-deployment verification

- [ ] Production landing page loads.
- [ ] Registration works.
- [ ] Email confirmation works if enabled.
- [ ] Login and logout work.
- [ ] Protected routes behave correctly.
- [ ] Resume create/read/update/delete works.
- [ ] RLS isolates users.
- [ ] Both templates render.
- [ ] PDF download works.
- [ ] Mobile layout is usable.
- [ ] No secrets appear in the browser bundle or repository.
- [ ] Refreshing a nested route does not produce a 404.

## 8. Common deployment issues

| Symptom | Check |
|---|---|
| Supabase client configuration error | Environment variable names and values |
| Login redirects incorrectly | Supabase Site URL and redirect allowlist |
| Database returns permission error | RLS enabled and policies correctly applied |
| Data missing after refresh | Save operation and database query |
| Vercel route returns 404 on refresh | SPA rewrite configuration |
| PDF works locally but not in production | Browser console, React PDF runtime errors, fonts/assets |
| Build fails | TypeScript errors, missing dependencies, environment assumptions |

## 9. Release rule

Do not call the application deployed successfully until the production smoke-test sequence in `TESTING.md` passes. A successful Vercel build alone does not prove authentication, RLS, persistence, or PDF export works.
