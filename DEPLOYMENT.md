# Deployment Checklist — Vercel

This file lists steps to deploy the Next.js app to Vercel and required configuration for Supabase, storage, and email.

1) Prerequisites
- A Supabase project with the database and `inquiries` bucket created.
- A Vercel account connected to this repository.
- Service role key from Supabase (keep secret).

2) Environment variables (set in Vercel Project -> Settings -> Environment Variables)
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase URL (public)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` — Service Role key (DO NOT expose to client)
- `ADMIN_EMAILS` — comma-separated admin emails allowed to sign in
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` — optional SMTP for notifications
- Optional: `NEXTAUTH_URL` if you later add NextAuth or external auth

Set these for both Preview and Production as appropriate.

3) Supabase configuration
- Make the `inquiries` storage bucket private (Storage → Buckets → inquiries → set to private).
- Ensure `buyer_inquiries` and `seller_inquiries` tables exist with `documents_uploaded TEXT[]` column.
- In Supabase Auth settings, add redirect URLs:
  - `http://localhost:3000` (for local dev)
  - `https://<your-vercel-domain>` (for production)

4) Vercel project settings
- Framework Preset: `Next.js` (auto-detected)
- Build command: `npm run build`
- Output directory: leave default (Next.js handles output)
- Node version: match your local Node (set in `engines` in `package.json` or Vercel settings)
- Add the Environment Variables listed above (mark `SUPABASE_SERVICE_ROLE_KEY` and SMTP_* as encrypted secrets)

5) Local `.env.local` template (create from example)
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
ADMIN_EMAILS=you@company.com
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-pass
SMTP_FROM="Site Notifications <no-reply@yourdomain.com>"
```

6) Deploy steps (local verification)
- Install deps and run dev:
```bash
npm install
npm run dev
```
- Build locally:
```bash
npm run build
npm start
```

7) Post-deploy verification
- Submit a buyer and seller inquiry with attachments; verify uploads show in Supabase Storage (object keys stored in DB).
- In Production, verify admin magic-link sign-in works (email redirect configured) and `/admin` loads.
- Test CSV export and download from `/admin`.
- Test document download from admin detail page (signed URLs valid).

8) Security & best-practices
- Keep `SUPABASE_SERVICE_ROLE_KEY` secret; only set it as a server-side env var in Vercel (do not expose to client builds).
- Use private storage bucket and signed URLs (implemented in `src/lib/supabase.ts`).
- Use `ADMIN_EMAILS` to whitelist admin accounts.
- Rotate keys periodically in Supabase and update Vercel env.

9) Troubleshooting
- 401 on export or admin pages: ensure `is_admin` cookie is set; check `SUPABASE_SERVICE_ROLE_KEY` and `ADMIN_EMAILS`.
- Signed URL failures: ensure `SUPABASE_SERVICE_ROLE_KEY` is present and `inquiries` bucket is private.
- SMTP issues: verify SMTP_* env and that the SMTP provider allows sending from `SMTP_FROM` domain.

10) Optional improvements (post-deploy)
- Add server-side admin sessions with refresh tokens and CSRF protection.
- Add role-based access with Supabase Auth instead of `ADMIN_EMAILS` env.
- Add automated tests and CI for exports and admin endpoints.

---
If you want, I can now: (A) finalize the README and add `.env.example`, (B) run a local end-to-end verification (requires you to set `.env.local`), or (C) prepare exact Vercel UI instructions with screenshots (text-only). Tell me which to do next.
