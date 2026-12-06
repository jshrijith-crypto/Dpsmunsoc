# DPS MUN Society Website

The official website for the DPS MUN (Model United Nations) Society at CHRIST (Deemed to be University). Includes a public-facing site, event registration, contact form, resource downloads, and a password-protected admin panel.

## Run & Operate

- `Project` run button — starts the frontend and production-mode API workflows.
- `PORT=3000 BASE_PATH=/ pnpm --filter @workspace/dps-mun run dev` — run the frontend (port 3000, preview at `/`)
- `NODE_ENV=production PORT=8080 pnpm --filter @workspace/api-server run build && NODE_ENV=production PORT=8080 pnpm --filter @workspace/api-server run start` — run the API against the configured Atlas database.
- `pnpm --filter @workspace/api-server run dev` — local development only; non-production mode requires a loopback MongoDB URI and rejects remote Atlas hosts.
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec

## Required Secrets

- `MONGODB_URI` — MongoDB Atlas connection string (stores registrations & contact messages)
- `SESSION_SECRET` — Express session secret (already set)
- `ADMIN_PASSWORD` — Password for the admin panel at `/admin/login`
- `GOOGLE_SPREADSHEET_ID` — existing CHRIST spreadsheet ID
- `GOOGLE_SERVICE_ACCOUNT_JSON` — service-account JSON used by the existing Sheets client

`GOOGLE_SHEETS_SYNC_ENABLED=true` enables future registration and contact synchronization. It is enabled in this Replit account after workbook setup and first-activation cutoff verification; do not enable it before those checks.
## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite 7 + Tailwind CSS v4, Wouter routing, Framer Motion
- API: Express 5 + MongoDB (Mongoose) for registrations/contacts
- Validation: Zod (`zod/v4`) via OpenAPI codegen (Orval)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/dps-mun/src/pages/` — all site pages (Home, About, Events, Achievements, Resources, Register, Team, Contact, Admin, AdminLogin)
- `artifacts/dps-mun/src/components/layout/` — Navbar, Footer, PageBackdrop
- `artifacts/dps-mun/public/` — PDFs (IntraMUN, PolicyX, Synthesis rulebooks), favicon, OG image
- `attached_assets/` — hero video and background images used by the frontend
- `artifacts/api-server/src/routes/` — registration, contact, export, admin, health routes
- `artifacts/api-server/src/models/` — Mongoose models (Registration, Contact)
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for API contract)
- `lib/api-client-react/src/generated/` — generated React Query hooks (do not hand-edit)
- `lib/api-zod/src/generated/` — generated Zod validation schemas (do not hand-edit)

## Architecture decisions

- MongoDB Atlas (via Mongoose) used for registrations and contacts — chosen for flexible schema and ease of Atlas hosting
- Express sessions + `ADMIN_PASSWORD` env var for simple admin authentication (no user DB needed)
- OpenAPI-first contract with Orval codegen — frontend uses generated hooks; backend uses generated Zod schemas
- Dark mode forced via `document.documentElement.classList.add("dark")` in App.tsx — site is dark-only by design
- Assets (video, images) stored in `attached_assets/` and aliased as `@assets` in Vite config

## Product

- **Home** — Hero with background video, society intro, CTA
- **About** — Society mission and background
- **Events** — Upcoming MUN events (IntraMUN, Synthesis, PolicyX)
- **Achievements** — Past accomplishments
- **Resources** — Downloadable rulebooks (PDF)
- **Register** — Event registration form (saves to MongoDB)
- **Team** — Society team members
- **Contact** — Contact form (saves to MongoDB)
- **Admin** (`/admin/login` → `/admin`) — Password-protected panel to view registrations and export to Excel

## User preferences

- Source of truth is GitHub: https://github.com/jshrijith-crypto/Dpsmunsoc
- Dark mode only — do not add light mode

## Gotchas

- After any OpenAPI spec change, always run codegen before editing routes or frontend hooks
- `attached_assets/` must exist at workspace root — Vite aliases `@assets` to it
- The `SESSION_SECRET` env var is required at API server startup; the server will throw if missing
- Git remote setup must be done via a Project Task (Replit sandbox blocks git remote commands from the main agent)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
