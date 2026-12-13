# Portfolio V5 — Cloudflare deployment runbook

This runbook deploys **only** `DevJel/Portfolio_Version_5` to the dedicated Pages project `jelvan-portfolio-v5` in the verified Portfolio 5 Cloudflare account.

## Live target and verified configuration

| Setting | Value |
|---|---|
| Cloudflare account ID | `47d805adb68f1f22385adc45433ee2bd` |
| GitHub repository | `DevJel/Portfolio_Version_5` |
| Production branch | `main` |
| Pages project | `jelvan-portfolio-v5` |
| Framework / build command | None / empty |
| Output directory | `.` (repository root) |
| Public URL | `https://jelvan-portfolio-v5.pages.dev/` |
| D1 database | `portfolio-v5-db` (APAC) |
| Pages D1 binding | `DB` (production and preview) |

Portfolio V4 is a separate project and is not modified by this configuration.

## 1. Cloudflare Pages project

The Pages project has been created in the verified account and connected to GitHub repository `DevJel/Portfolio_Version_5`. Production deployments are enabled for `main`; preview deployments are enabled for branches. The Git source is configured in Cloudflare Pages, so commits to `main` should trigger production deployments.

## 2. D1 database

The database `portfolio-v5-db` was created in APAC with ID:

```text
5c39ce89-6929-4b84-963d-5ac72d9a604b
```

The SQL in `db/schema.sql` has been applied. The `DB` binding is configured in both production and preview Pages environments and is also recorded in `wrangler.toml`.

Apply future schema changes with:

```bash
npm run db:migrate
```

The current Functions use Cloudflare D1 (`env.DB.prepare(...)`); this is not a Turso connection. Do not describe it as Turso or simply rename the binding. A future Turso migration requires changing the Functions to use a supported remote libSQL client and encrypted connection secrets.

## 3. Runtime variables and remaining secrets

Configured in production and preview:

| Name | Type | Value |
|---|---|---|
| `SITE_ORIGIN` | Plain text | `https://jelvan-portfolio-v5.pages.dev` |
| `CONTACT_TO` | Plain text | `hello@work.jelvan.pro` |

**Still required before declaring the admin area production-ready:** set a strong `ADMIN_PASSWORD` in Pages → Settings → Variables and Secrets as an encrypted secret. Do not commit it or put it in public docs. Set `ADMIN_EMAIL` only if the admin code uses it and an intended address is confirmed.

The optional `MAILER` service binding is not configured. Contact messages can be persisted to D1, but email notifications are not confirmed until a dedicated mailer service is connected and tested.

## 4. Validation and release flow

The GitHub Actions workflow `Validate Portfolio V5` runs `npm install` and `npm run validate` for pushes and pull requests. A green validation run does not by itself prove a Cloudflare deployment succeeded.

For each release:

1. Work on a feature branch and open a pull request to `main`.
2. Require validation to pass before merging.
3. Confirm Cloudflare Pages created a production deployment for the merged commit SHA.
4. Test the live homepage, static assets, routes, contact API, and admin functionality.

Manual deployment, if needed:

```bash
npm ci
npm run validate
npm run deploy
```

Authenticate Wrangler to the verified Portfolio 5 account before running manual deployment.

## 5. Smoke tests and readiness

- `/` returns HTTP 200 and loads CSS/JS.
- `/showcase/` and `/docs/case-studies/` are reachable.
- `/robots.txt` points to the V5 sitemap.
- `/sitemap.xml` contains only V5 canonical URLs.
- `POST /api/contact` rejects invalid input and silently handles the honeypot.
- A valid contact message is inserted into `contact_messages`; rate limiting is enforced through `contact_rate`.
- `/admin/` login, session validation, logout, and CRUD must be tested after `ADMIN_PASSWORD` is configured.
- Contact email delivery is not ready until `MAILER` is connected and tested.

## 6. Rollback and separation

Use Pages → Deployments → select a previous successful production deployment → rollback/promote. Do not force-push or rewrite Git history as a production rollback. Never connect V5 to the V4 Pages project or move V4's custom domain.
