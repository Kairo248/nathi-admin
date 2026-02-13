# Nathi Salon Admin

A professional admin dashboard for salon product inventory management, built with Next.js (App Router), Tailwind CSS, and Lucide React icons.

## Features

- **Mock login** — Email/Password (demo: `admin@salon.com` / `admin123`)
- **Product management** — Table with Name, Category, Price, status tags (New, Special, Promotion), Edit/Delete
- **Add/Edit product** — Modal form with Zod validation, currency prefix (R), category dropdown (Hair, Skin, Nails), and switch toggles for Is New, Is on Special, Is on Promotion
- **Sidebar navigation** — Products, Orders, Settings (Orders and Settings are placeholders)
- **Responsive** — Mobile-friendly with a slide-out sidebar and scrollable table

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React
- Zod + react-hook-form + @hookform/resolvers

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign in with `admin@salon.com` / `admin123`, then use **Products** to manage inventory.

## Data

Product state is kept in a in-memory store (`lib/store.ts`). Data resets on refresh. The app uses the shared `Product` type so it can be aligned with other apps (e.g. a customer-facing store).
