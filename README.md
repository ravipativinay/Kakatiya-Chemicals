# Kakatiya Chemicals — B2B Chemical Trading Website

Professional B2B chemical trading platform for **Kakatiya Chemicals**, serving Andhra Pradesh & Telangana.

## Tech Stack

- **Frontend:** Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **3D:** React Three Fiber + Three.js
- **Forms:** React Hook Form + Zod validation
- **Database:** Supabase (PostgreSQL)
- **Hosting:** Vercel (free tier → Pro for commercial use)

## Pages

| Page | URL |
|------|-----|
| Home | `/` |
| About Us | `/about` |
| Products | `/products` |
| Contact | `/contact` |
| Buyer Inquiry | `/inquiry/buyer` |
| Seller Listing | `/inquiry/seller` |

## Getting Started (VS Code)

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase (optional for local dev)

Forms work in **dev mode** without Supabase (submissions log to terminal).

For production:

1. Create free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to **SQL Editor** → paste contents of `supabase/schema.sql` → Run
4. Copy `.env.example` to `.env.local` and add your keys:

```bash
cp .env.example .env.local
```

### Notes for local verification

- To run a full end-to-end local test you must populate `.env.local` with Supabase keys and SMTP settings (if testing email). The `SUPABASE_SERVICE_ROLE_KEY` is required to test private storage signed URLs.
- Create the `inquiries` storage bucket in Supabase and mark it private to match production behavior.

### Running build and tests locally

```bash
npm run build
npm start
```

If you want me to run end-to-end checks locally (submit forms, verify uploads, sign-in), paste your `.env.local` values here or set them in the environment where this agent runs. For security, prefer setting values yourself and I'll run the verification steps.

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Deploy to Vercel + connect your .in domain

1. Push code to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Add environment variables from `.env.local`
4. Go to **Settings → Domains** → add your `.in` domain
5. Update DNS at your registrar with Vercel's records

## Products Listed

1. DMF (Dimethylformamide)
2. Isopropyl Alcohol (IPA) — specs cleaning
3. LABSA — detergent raw material
4. Urea — agriculture
5. Glyphosate Technical — agriculture
6. Methanol
7. Acetone
8. Toluene
9. Caustic Soda (NaOH)
10. Ethyl Acetate

## Phase 2 (Coming Next)

- Email notifications on form submit (Resend)
- WhatsApp alerts to your number (Meta Cloud API)
- Admin dashboard to view all leads

## Update Contact Details

Edit `src/lib/constants.ts` to update phone, email, WhatsApp, and address.
