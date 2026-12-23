# KrishiHaat — Frontend

Next.js (App Router) client for **KrishiHaat**, a Bangladesh farm-to-home harvest pre-order marketplace.

## Features

- Public home, harvest catalog (`/batches`), batch details, about, and AI assistant pages.
- BetterAuth email/password and Google sign-in/sign-up (`/login`, `/register`); the session cookie is exchanged for a short-lived JWT used by the Express API.
- Role-based protected dashboards:
  - `/dashboard/user` — buyer overview, orders, SSLCommerz payment history, profile.
  - `/dashboard/operator` — overview, add batch, my batches, batch status flow (open → dispatched → delivered), buyer orders per batch.
  - `/dashboard/admin` — analytics with aggregation charts, crops CRUD, operator verification, all batches, transactions.
- Server-side search, category/district filter, sorting, and 9-per-page pagination on `/batches`.
- Pre-order form with quantity/price calculation and SSLCommerz sandbox redirect; no overselling (quantity is reserved only after server-side payment validation).
- Gemini-powered harvest assistant and operator batch description generator (server-side key only).
- Toasts, loading, error, not-found, and empty states across the app.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_API_URL` to the running backend URL (default `http://localhost:5000`).

The backend repo must be running and seeded (`POST http://localhost:5000/api/seed`) for live crops, batches, orders, and demo logins.

## Demo accounts (after seeding)

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@krishihaat.com` | `Admin@123` |
| Verified operator | `operator@krishihaat.com` | `Operator@123` |
| Buyer | `buyer@krishihaat.com` | `Buyer@123` |

## Deployment (Vercel)

1. Import this repo into Vercel (framework: Next.js).
2. Add environment variable `NEXT_PUBLIC_API_URL` pointing to the deployed backend.
3. Ensure the backend sets `CLIENT_URL` and BetterAuth `trustedOrigins` to the deployed frontend URL.

No API secrets are stored in this frontend; credentials stay in the backend environment.
