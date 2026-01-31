# Mint & Groove — Next.js (App Router) Port

This is a conversion of the original Vite + React + TypeScript + Tailwind + shadcn/ui project to Next.js 14 (App Router).

## What changed
- Replaced Vite with Next.js (see `package.json` scripts).
- App Router enabled via `/app` directory:
  - `app/layout.tsx` sets up global HTML shell and imports `app/globals.css`.
  - `app/page.tsx` is the port of `src/pages/Index.tsx` (marked as `"use client"` because it uses hooks).
  - `app/not-found.tsx` ports `src/pages/NotFound.tsx`.
- Tailwind config, shadcn components, and all UI logic are preserved under `src/components`.
- Assets moved to `public/` (including `/public/assets` copied from `src/assets`).
- `import.meta.env` env variables replaced with `process.env.NEXT_PUBLIC_*`.
- Removed `react-router-dom`; routing is handled by Next.js.

## Dev
```bash
npm i
npm run dev
# or bun/pnpm if you prefer
```

If you had any custom routes in React Router, create matching routes in `app/` as folders with `page.tsx` files.
