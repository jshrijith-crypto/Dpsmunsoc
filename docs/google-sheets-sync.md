# DPSMUNSOC Google Sheets synchronisation

The Express backend records submissions in MongoDB first. A background worker copies new production records to **DPSMUNSOC Registrations Master**. The existing website, Admin Dashboard and Excel exports continue to read MongoDB. Forum registration availability still comes from the existing shared configuration.

## 1. Create the Google service account

1. Sign in to [Google Cloud Console](https://console.cloud.google.com/) using an account authorised to administer a Google Cloud project for this integration. Select or create that project.
2. Open **APIs & Services → Library**, find **Google Sheets API**, open it, and select **Enable**.
3. Open **IAM & Admin → Service Accounts → Create service account**. Enter a name such as **DPSMUNSOC Sheets Sync**, select **Create and continue**, skip the optional project role and user access steps, and select **Done**. The service account needs no Google Cloud project role for this integration.
4. Open the service account and copy its **Email** address. Under **Keys**, choose **Add key → Create new key → JSON → Create**. Keep the downloaded key private and move it directly to Replit Secrets. Follow your organisation’s secure key storage policy and remove the downloaded copy once you no longer need it. If the organisation disables key creation, ask its Cloud administrator for an approved credential method.

The service account requests the Google Sheets scope. Workbook access is controlled by the sharing permissions granted to that service account. A dedicated service account shared on this single workbook keeps its access limited to the intended file.

## 2. Share the existing private workbook

1. Open the existing **DPSMUNSOC Registrations Master** workbook as its CHRIST University owner.
2. Choose **Share**, add the service-account email from step 4 as **Editor**, and confirm. Keep **General access** set to **Restricted**. Give named MUNSoc administrators **Viewer** access.
3. Keep the workbook blank before setup. The initializer reuses a single blank default worksheet for **Overview** and adds **IntraMUN**, **Synthesis**, **PolicyX**, **Future MUN**, and **Contacts**. It can also finish a layout with some of these tabs already present and blank. The workbook stays under the existing owner.

If CHRIST University blocks the Editor invitation, leave sync disabled and ask the Workspace administrator if that service-account principal may be granted access to this workbook. If they require an approved OAuth application instead, ask the administrator to approve a Google Cloud project under the university organisation and the necessary per-file access. In that approved project, enable the Google Sheets and Google Picker APIs, configure **Google Auth Platform → Branding, Audience and Data Access** for the university audience, and create a **Web application** OAuth client in **Clients** with the approved HTTPS callback URL. Use Picker with the Drive `drive.file` scope so the owner selects this workbook explicitly. The backend would then need the approved OAuth consent flow and secure refresh-token storage. The current implementation uses a service account. OAuth is a follow-up change requiring approval.

## 3. Prepare Replit Secrets

Open the production Replit app’s **Tools → Secrets**. Add the keys below, and verify the production deployment will receive them when you are ready to deploy.

| Secret | Value |
| --- | --- |
| `MONGODB_URI` | The existing Atlas connection string for the application database user. Both Atlas SRV and standard connection strings are supported. Use the original cluster with access to `dpsmunsocWebsite`. The driver explicitly selects `dpsmunsocWebsite` for registrations, contacts, sessions and the Sheets queue. |
| `ADMIN_PASSWORD` | The existing production admin password. |
| `SESSION_SECRET` | The existing production session signing secret. Keep the same value across instances and deployments. |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | The raw contents of the downloaded Google service-account JSON file as one secret. Keep the JSON object and the private key's original JSON newline escapes. Avoid shell quotes around the object, Base64 encoding or a file path. |
| `GOOGLE_SPREADSHEET_ID` | The ID in the existing workbook URL between `/spreadsheets/d/` and the next slash. |
| `GOOGLE_SHEETS_SYNC_ENABLED` | `false` during preparation and review. Change to `true` only after the workbook is shared and production activation is explicitly approved. |

Keep the Atlas URI and Google key in Replit only. Codex Cloud and other development runs use the existing loopback MongoDB connection with `directConnection=true`. The application database user needs normal read and write access on `dpsmunsocWebsite`, including permission to initialise the synchronisation collections and their index. Confirm that the deployed Replit application can reach Atlas under your existing Network Access rules.

## 4. Initialise the workbook in Replit

Run this in the Replit Shell from the repository root after setting the two Google credentials in Secrets and installing dependencies. Leave live sync set to `false`.

```sh
pnpm --filter @workspace/api-server run build && pnpm --filter @workspace/api-server run sheets:initialize
```

The command uses the configured spreadsheet, writes workbook formatting in a single Google Sheets batch, and confirms the headings. It reads no MongoDB data and leaves live sync disabled. A repeat run verifies the managed workbook and preserves its rows and chart. If a required tab already contains data before initial setup, or someone has renamed a managed tab or heading, setup stops and preserves the current workbook. For an HTTP 403, confirm the Sheets API is enabled and the service account is an Editor on this exact workbook.

## 5. Deploy and activate after approval

1. Keep the existing **Autoscale** deployment type. Use Node.js 20.19+ on the 20.x line, or 22.12+ on a newer line. Install dependencies with `pnpm install --frozen-lockfile`.
2. Use this Replit build command from the repository root. It builds the website and API independently.

   ```sh
   pnpm --filter @workspace/api-server run build && NODE_ENV=production PORT=3000 BASE_PATH=/ pnpm --filter @workspace/dps-mun run build
   ```

3. Use this production run command for the existing port 8080. Express serves the built website and `/api` on the same origin.

   ```sh
   NODE_ENV=production PORT=8080 pnpm --filter @workspace/api-server run start
   ```

4. Deploy first with sync disabled. Check the homepage, an internal page loaded directly, `/api/health`, and admin login over HTTPS. Check the six workbook tabs, headings and Overview chart. Enable sync by setting `GOOGLE_SHEETS_SYNC_ENABLED=true` in the production deployment Secrets and applying that change only after explicit approval. The worker records its first activation in MongoDB. Pre-activation records remain excluded. Eligible records created after the first activation are recovered following temporary pauses.
5. After the first genuine submission, confirm its MongoDB ID appears once on the corresponding tab and the Overview count increments. The Future MUN tab has three separate portfolio columns for each of its three committee choices. Dates display in India Standard Time and phone numbers are written as text.

Autoscale can suspend the app while it is idle. The worker checks for work roughly every three seconds while an instance is running. Cold start, database connection, queue backlog, Google retries and the remainder of a crashed worker's 90-second job lease can add delay. While every instance is asleep, there is no delivery deadline. The queue resumes the next time an instance runs. The setup command and this change leave the deployment type and hosting costs as they are.

## 6. Operate the workbook

- Keep the data tabs as managed reporting outputs. Use filter views for sorting and filtering. Avoid inserting, deleting, or rearranging the physical rows or changing the tab names, headers, or ID column. Each job retains a reserved row so retries are safe if a timed-out request succeeds later. A reserved row occupied by another document is left intact and reported for review.
- If sync is paused or Google is unavailable, the website continues accepting submissions into MongoDB. The worker retries with backoff and respects Google’s retry guidance. It also reconciles recent source records that missed enqueueing. A rare interrupted row reservation can leave a blank row, which the Overview formulas skip.

The MongoDB collections `google_sheets_sync_jobs` and `google_sheets_sync_state` store job status, retry dates, row reservations and the activation cut-off. Jobs contain source IDs and sanitised error codes. The production logs report retry categories and HTTP status when available. They omit the sheet ID, Google API response bodies, credentials, and submission fields. Fix credentials or permissions and let the worker retry existing jobs. A different spreadsheet ID is rejected after first activation so queued records cannot silently move to a new destination.

## Local regression tests

Start the existing loopback MongoDB development container. From `artifacts/api-server` run:

```sh
node test/run-google-sheets-sync.mjs
```

The suite uses a randomly named local test database, the Express submission routes, and a mocked Sheets adapter. The API request-format tests use a generated test key and intercepted HTTP. No Google account or spreadsheet access is needed.
