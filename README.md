# LuminaLearn LMS

> **Independent Portfolio Concept by AereoStack** — A full-stack bilingual (Arabic RTL / English LTR) EdTech SaaS & Course Marketplace built with Next.js 15 (App Router), TypeScript, Prisma ORM, NextAuth.js, and Supabase (PostgreSQL & Storage).

---

## Core Architecture & Features

- **Zero-Config In-Memory Fallback**: Checks `process.env.DATABASE_URL` before instantiating Prisma. When unset (such as instant previews), every API route and page seamlessly serves rich bilingual in-memory data with valid HTTP 200 JSON responses—zero 500 errors, zero setup required.
- **Role-Based Access Control (NextAuth.js)**: Supports Email/Password credentials (`scrypt` hashing), Google & GitHub OAuth, and an instant 1-click **Demo Mode Switcher** (`STUDENT`, `INSTRUCTOR`, `ADMIN`).
- **Four Connected Layers**:
  1. **Marketing & Editorial MDX**: Landing page (`/`), Pricing (`/pricing`), MDX Blog (`/blog`, `/blog/[slug]`), Changelog (`/changelog`), and Legal pages (`/privacy`, `/terms`, `/refund`).
  2. **Auth & Onboarding**: `/login`, `/register`, `/reset-password`, and role-specific `/onboarding`.
  3. **Course Sales & Distraction-Free Player**: Course sales page with accordion curriculum & free previews (`/courses/[slug]`), split-view interactive lesson player with live progress tracking (`/learn/[courseId]`), and automatic PDF Certificate generator (`/certificates/[id]`).
  4. **Instructor Studio (`/instructor`)**: Drag-and-drop course & chapter builder (`@dnd-kit`), revenue analytics (`recharts`), and student progress table (`@tanstack/react-table`) with UTF-8 CSV export.

---

## Connecting Supabase (PostgreSQL & Storage)

LuminaLearn runs out of the box in Demo Mode. To connect a live Supabase database and switch to persistent PostgreSQL storage:

### 1. Create a Supabase Project
1. Sign in to [supabase.com](https://supabase.com) and create a new PostgreSQL project.
2. Navigate to **Project Settings → Database → Connection string**.
3. Copy both the **Transaction pooler** URL (`DATABASE_URL`) and the **Direct connection** URL (`DIRECT_URL`).

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and populate the following keys:

```bash
DATABASE_URL="postgresql://postgres.[project-ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[project-ref]:[password]@aws-0-[region].pooler.supabase.com:5432/postgres"

NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

# Optional OAuth Providers
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_ID=""
GITHUB_SECRET=""

# Optional Supabase Storage (for course media & downloadable PDFs)
NEXT_PUBLIC_SUPABASE_URL="https://[project-ref].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY=""
SUPABASE_SERVICE_ROLE_KEY=""

# Optional Stripe Checkout
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
```

### 3. Push the Prisma Schema
Run the following commands to generate the Prisma Client and sync the schema (`User`, `Course`, `Chapter`, `Lesson`, `Attachment`, `UserProgress`, `Purchase`, `Certificate`) with Supabase PostgreSQL:

```bash
npx prisma generate
npx prisma db push
```

Once `DATABASE_URL` is set, the data layer in `lib/db.ts` automatically routes queries to Supabase PostgreSQL instead of the in-memory store.

### 4. Configure Supabase Storage Buckets (Optional)
Create two buckets in **Supabase → Storage**:
- `course-media` (public read for thumbnails & preview trailers)
- `lesson-attachments` (signed URLs for enrolled student downloads)

---

## Portfolio Disclaimer

This application is an independent portfolio concept developed by **AereoStack** for technical demonstration purposes. All courses, instructors, student records, sales figures, and digital certificates are fictional.
