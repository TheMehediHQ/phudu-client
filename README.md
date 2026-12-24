# Phudu Medical Appointment App — Frontend Client

Next.js (App Router) frontend for the **Phudu Doctor Appointment Booking** full-stack application.

## Problem Solved
Replaces manual phone-based appointment scheduling with a responsive web platform where patients can search verified specialists, pick open slots without double booking, pay via Stripe Sandbox, and track every status change in role-based dashboards.

## Roles & Dashboards
- **Patient (`/dashboard/patient`):** Stats overview, status chart, booking history, edit/cancel/delete own `Pending` appointments, Stripe Checkout payment.
- **Doctor (`/dashboard/doctor`):** Incoming patient appointments, approve/decline/complete workflow, status pipeline chart, own doctor profile management.
- **Admin (`/dashboard/admin`):** Real DB stats & Recharts visualizations, user management (change role, block/unblock), doctor CRUD, all verified payments table.

## Features
- Email/password register & login + **Google Login** (`@react-oauth/google`).
- Private routes guarded with `ProtectedRoute` and automatic redirect back to the intended page (`/login?redirect=...`).
- Server-side **search, filter (speciality, day), sort, and pagination** on `/doctors`.
- Live slot availability on `/doctors/[id]` (already-booked slots are disabled).
- Stripe Checkout integration with server-side verification on `/payment/success`.
- Responsive layout across mobile, tablet, and desktop with loading, empty, and error states.

## Tech Stack
- **Framework:** Next.js (App Router), React
- **Styling:** Tailwind CSS
- **Charts & Icons:** Recharts, Lucide React
- **Auth UI & Toasts:** `@react-oauth/google`, `react-hot-toast`

## Token Storage Decision
We pair an `httpOnly` cookie issued by the Express server with a `localStorage` Bearer token fallback (`phudu_auth_token`) so authenticated requests work reliably across separate client/server deployment domains (e.g., Vercel + Render). All sensitive secrets (`JWT_SECRET`, `STRIPE_SECRET_KEY`, `MONGODB_URI`) stay strictly on the server.

## One Design Decision & Why
On `/doctors/[id]`, we never calculate or send the consultation fee from the client during checkout. The backend always reads `doctor.fee` from MongoDB when creating the appointment and Stripe Checkout Session, preventing price tampering.

## Setup
```bash
npm install
cp .env.example .env.local
# Set NEXT_PUBLIC_API_URL and NEXT_PUBLIC_GOOGLE_CLIENT_ID
npm run dev
```

## Demo Credentials (after seeding backend)
| Role | Email | Password |
| :--- | :--- | :--- |
| Admin | `admin@phudu.com` | `Admin123!` |
| Doctor | `doctor@phudu.com` | `Doctor123!` |
| Patient | `patient@phudu.com` | `Patient123!` |

## Live Links & Repos
- **Live Client URL:** *(add after deploying to Vercel)*
- **Live Server URL:** *(add after deploying to Render / Railway)*
- **Server GitHub Repo:** *(add GitHub URL)*
