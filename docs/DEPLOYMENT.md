# Portfolio V5 — Cloudflare deployment runbook

This runbook deploys **only** `DevJel/Portfolio_Version_5` to the dedicated Cloudflare Pages project `jelvan-portfolio-v5`.

Do not connect this repository to the V4 Pages project, replace V4, or move the V4 custom domain. The V5 target account must be explicitly verified before creating or changing resources.

## Target configuration

| Setting | Value |
|---|---|
| GitHub repository | `DevJel/Portfolio_Version_5` |
| Production branch | `main` |
| Pages project | `jelvan-portfolio-v5` |
| Framework preset | None |
| Build command | Empty |
| Build output directory | `.` (repository root) |
| Functions | Cloudflare Pages Functions in `functions/` |
| Public URL | `https://jelvan-portfolio-v5.pages.dev/` |

## 1. Verify the Cloudflare account before making changes

1. Open Cloudflare Dashboard → account switcher.
2. Select the specifically approved account for V5.
3. Verify its account ID against the deployment owner’s instruction.
4. Do not substitute another account if the requested account is unavailable.
5. Confirm that the account has access to the GitHub repository through the Cloudflare Pages Git integration.

A successful GitHub authorization is not proof that the correct Cloudflare account is selected. Confirm both account ID and repository authorization.

## 2. Create or repair the Pages project

In Workers & Pages:

1. Open the existing `jelvan-portfolio-v5` project, or create it if it does not exist in the approved account.
2. Connect GitHub repository `DevJel/Portfolio_Version_5`.
3. Set production branch to `main`.
4. Use framework preset **None**.
5. Leave build command empty.
6. Set output directory to `.`.
7. Save and deploy.

Do not create a second project with a similar name. If a project already exists, inspect its Git source and settings before changing it.

## 3. Configure D1 for Pages Functions

The current contact and admin Functions use the Cloudflare D1 API (`env.DB.prepare(...)`). The schema is SQLite/D1 SQL; it is **not a configured Turso connection**. The optional `@libsql/client` package does not automatically connect the Pages Functions to Turso.

Create the database in the same approved Cloudflare account:

```bash
npx wrangler login
npx wrangler d1 create portfolio-v5-db
```

Copy the actual database ID from the result. Apply the schema remotely:

```bash
npm run db:migrate
```

Then add the D1 binding to `wrangler.toml` using the real ID:

```toml
[[d1_databases]]
binding = "DB"
database_name = "portfolio-v5-db"
database_id = "PASTE_REAL_DATABASE_ID"
```

Save, commit, and redeploy. Alternatively, configure the binding in Pages → Settings → Functions → D1 database bindings with variable name `DB`.

Do not declare admin/contact functionality production-ready until the binding exists and a real insert/read test succeeds. If the architecture is later migrated to Turso, update the Functions to use a supported remote libSQL client and secrets; do not merely rename the D1 binding.

## 4. Configure runtime variables and secrets

Set production variables in Pages → Settings → Variables and Secrets:

| Name | Type | Value |
|---|---|---|
| `SITE_ORIGIN` | Plain text | `https://jelvan-portfolio-v5.pages.dev` |
| `CONTACT_TO` | Plain text | `hello@work.jelvan.pro` |
| `ADMIN_PASSWORD` | Secret | Set a strong unique password |
| `ADMIN_EMAIL` | Optional | Admin login email |

Never put secret values in GitHub, `wrangler.toml`, build logs, or public documentation. The optional `MAILER` service binding is not configured by this runbook; without it, the contact API can store a message but will not send an email notification.

## 5. GitHub checks and deployment flow

The repository validation workflow runs on pushes and pull requests. A green check validates required files and project structure; it does not prove Cloudflare deployed the same commit.

Recommended release flow:

1. Work on a feature branch.
2. Open a pull request to `main`.
3. Require the validation workflow to pass.
4. Merge to `main`.
5. In Cloudflare Pages → Deployments, confirm the production deployment references the merged commit SHA.
6. Open the Pages URL and test homepage, assets, showcase, contact API, and admin routes.

Manual deployment from the repository root:

```bash
npm ci
npm run validate
npx wrangler pages deploy . --project-name jelvan-portfolio-v5
```

Use manual deployment only when authenticated to the approved Cloudflare account.

## 6. Smoke tests

- `/` returns HTTP 200 and loads CSS/JS.
- `/showcase/` and `/docs/case-studies/` are reachable.
- `/robots.txt` points to the V5 sitemap.
- `/sitemap.xml` contains only V5 canonical URLs.
- `POST /api/contact` rejects invalid input and silently handles the honeypot.
- With D1 bound, a valid contact message is stored and rate limiting is enforced.
- `GET /api/public/content` returns published content.
- `/admin/` is not considered operational until D1 and `ADMIN_PASSWORD` are configured.
- Login, session validation, logout, and CRUD operations are tested before declaring admin production-ready.

## 7. Rollback

Use Pages → Deployments → select a previous successful production deployment → rollback/promote. Do not force-push or rewrite Git history as a production rollback.

## 8. Current architecture boundary

The static portfolio can deploy without D1. Dynamic contact persistence and the admin dashboard require D1 because the current Functions call `env.DB.prepare`. Email notification additionally requires a configured `MAILER` service binding. Keep these readiness states separate in release notes and health checks.
