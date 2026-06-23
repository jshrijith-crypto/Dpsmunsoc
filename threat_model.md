# Threat Model

## Project Overview

DPS MUN Society Website is a public React + Vite site backed by an Express 5 API and MongoDB. It collects event registrations and contact submissions from unauthenticated visitors, and exposes a password-protected admin panel that lets administrators view and export all collected submissions. The deployed production site is publicly reachable at `dpsmunsoc.online`.

Production-relevant code lives primarily in `artifacts/dps-mun/` and `artifacts/api-server/`. `artifacts/mockup-sandbox/` is a development-only playground and `artifacts/dps-mun-video/` is a content-generation artifact; both should normally be ignored unless production reachability is demonstrated.

## Assets

- **Registration data** — names, email addresses, phone numbers, class/section, roll numbers, event preferences, teammate/participant details, and free-text MUN experience. Compromise exposes student PII and event participation data.
- **Contact submissions** — names, email addresses, and message contents. Compromise exposes user communications and can reveal personal details.
- **Admin session state** — Express session cookies and Mongo-backed session records controlling access to registration/contact data and exports.
- **Administrative secret** — the shared `ADMIN_PASSWORD` environment variable. Compromise grants broad admin access because the app uses a single password-based admin boundary.
- **Operational secrets and infrastructure access** — `SESSION_SECRET` and `MONGODB_URI`, which protect session integrity and database access.

## Trust Boundaries

- **Browser to API** — all client requests cross from an untrusted browser into the Express API. Public form inputs must be treated as attacker-controlled.
- **Unauthenticated public users to admin-only APIs** — `/api/admin/*`, `/api/registrations*`, `/api/contacts*`, and export routes must enforce the admin boundary server-side.
- **API to MongoDB** — the API stores both submission data and session state in MongoDB. Any authorization or query flaw on the API side exposes stored PII at database scale.
- **Production versus dev-only artifacts** — `mockup-sandbox` and video artifacts may contain patterns that are not production-reachable and should not drive findings without evidence.

## Scan Anchors

- Production API entry points: `artifacts/api-server/src/index.ts`, `artifacts/api-server/src/app.ts`, `artifacts/api-server/src/routes/`
- Production frontend entry points: `artifacts/dps-mun/src/main.tsx`, `artifacts/dps-mun/src/App.tsx`, `artifacts/dps-mun/src/pages/`
- Highest-risk areas: `src/routes/admin.ts`, `src/middleware/requireAdmin.ts`, session configuration in `src/app.ts`, export/data retrieval routes in `src/routes/export.ts`, `src/routes/registration.ts`, and `src/routes/contact.ts`
- Public surfaces: registration routes, contact route, health endpoints, all public pages under `artifacts/dps-mun/src/pages/`
- Admin surfaces: `/api/admin/login`, `/api/admin/logout`, `/api/admin/me`, `/api/registrations`, `/api/contacts`, `/api/*/export`, and frontend pages `/admin/login` and `/admin`
- Dev-only areas to ignore by default: `artifacts/mockup-sandbox/`, `artifacts/dps-mun-video/`

## Threat Categories

### Spoofing

The core spoofing risk is takeover of the shared admin boundary. The application uses a single password (`ADMIN_PASSWORD`) and a session flag (`req.session.isAdmin`) rather than individual accounts. The system must ensure the admin password cannot be guessed online at practical rates and that only authenticated sessions can reach admin data and export routes.

### Tampering

Unauthenticated visitors can submit registrations and contact messages directly to public API routes. The system must validate request bodies server-side and prevent automated abuse that could flood storage, poison administrative exports, or degrade the usefulness of collected event data.

### Information Disclosure

The API stores and serves student/contact PII. All admin-only data retrieval and export endpoints must remain inaccessible to public users, and operational endpoints must avoid disclosing unnecessary internal state. Logs and error paths must not expose secrets or sensitive submission contents beyond what operators genuinely need.

### Denial of Service

The public deployment exposes unauthenticated write endpoints and a password-protected login endpoint to the internet. The system must resist high-volume submission spam and repeated login attempts that could exhaust storage, bury legitimate submissions, or enable brute-force takeover of the admin panel.

### Elevation of Privilege

The most important privilege boundary is between public users and administrators. Server-side authorization must protect every admin data and export route, session handling must preserve the integrity of the admin flag, and cross-origin/browser behavior must not let another site operate the admin session or read admin-only responses.