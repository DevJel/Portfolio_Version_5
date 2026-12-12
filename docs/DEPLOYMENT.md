# Deployment steps — Portfolio Version 5

Deploy **in the same Cloudflare account** as Portfolio V4. Do **not** replace the V4 project.

| | V4 (keep) | V5 (this repo) |
|--|-----------|----------------|
| **Pages project** | `jelvan-portfolio-introduction` | `jelvan-portfolio-v5` |
| **GitHub repo** | `DevJel/Portfolio_Version_4.0` | `DevJel/Portfolio_Version_5` |
| **Branch** | `main` | `main` |
| **Build** | none · output `/` | none · output `/` |
| **Public URL** | https://jelvan-portfolio-introduction.pages.dev/ | https://jelvan-portfolio-v5.pages.dev/ |
| **Admin** | — | `/admin/` |

Related: [ADMIN.md](./ADMIN.md) · [COMPLETE.md](./COMPLETE.md)

---

## Prerequisites

- Cloudflare account that already has **jelvan-portfolio-introduction**
- GitHub access to **DevJel/Portfolio_Version_5**
- Node.js 18+ (for CLI / Wrangler)
- Optional: `npx wrangler` logged into that same account

---

## Step 1 — Create the Pages project (Git-connected)

1. Open [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Confirm you are in the **same account** as `jelvan-portfolio-introduction`.
3. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
4. Authorize GitHub if needed → select **`DevJel/Portfolio_Version_5`**.
5. Configure the project:

   | Setting | Value |
   |---------|--------|
   | Project name | `jelvan-portfolio-v5` |
   | Production branch | `main` |
   | Framework preset | **None** |
   | Build command | *(leave empty)* |
   | Build output directory | `/` (repo root) |

6. Click **Save and Deploy**.
7. Wait until the production deployment is **Success**.
8. Open: **https://jelvan-portfolio-v5.pages.dev/**

Static site (homepage, showcase, case studies) works at this point. Contact persistence and admin need Steps 2–4.

---

## Step 2 — Create D1 database

In a terminal (same Cloudflare account):

```bash
npx wrangler login
npx wrangler d1 create portfolio-v5-db
```

Copy the printed **`database_id`**.

Apply the schema (contact + admin sessions + projects + research + profile):

```bash
cd Portfolio_Version_5   # or clone the repo first
npx wrangler d1 execute portfolio-v5-db --remote --file=./db/schema.sql
```

### Bind D1 to the Pages project

**Dashboard path:**

1. **Workers & Pages** → **jelvan-portfolio-v5** → **Settings** → **Bindings** (or Functions → D1).
2. Add binding:
   - **Variable name:** `DB`
   - **D1 database:** `portfolio-v5-db`
3. Save → trigger a new deployment if Cloudflare does not auto-redeploy.

**Optional — `wrangler.toml`:** uncomment and set:

```toml
[[d1_databases]]
binding = "DB"
database_name = "portfolio-v5-db"
database_id = "PASTE_DATABASE_ID_HERE"
```

Commit only after the real ID is filled (or keep it local).

---

## Step 3 — Environment variables

**Workers & Pages** → **jelvan-portfolio-v5** → **Settings** → **Environment variables** (Production):

| Name | Example | Required |
|------|---------|----------|
| `SITE_ORIGIN` | `https://jelvan-portfolio-v5.pages.dev` | Recommended |
| `CONTACT_TO` | `hello@work.jelvan.pro` | Contact form |

Redeploy after changing vars if the UI requires it.

---

## Step 4 — Admin secrets (login dashboard)

Admin lives at **`/admin/`**. It needs secrets (never commit these):

| Secret | Purpose |
|--------|---------|
| `ADMIN_PASSWORD` | **Required** — dashboard password |
| `ADMIN_EMAIL` | Optional — if set, login email must match |

**CLI:**

```bash
npx wrangler pages secret put ADMIN_PASSWORD --project-name jelvan-portfolio-v5
npx wrangler pages secret put ADMIN_EMAIL --project-name jelvan-portfolio-v5
```

**Dashboard:** Settings → Variables → add as **encrypted** secrets.

Then open:

1. https://jelvan-portfolio-v5.pages.dev/admin/
2. Sign in → **Projects** / **Research** / **Profile & resume**

Details: [ADMIN.md](./ADMIN.md)

---

## Step 5 — CLI-only deploy (alternative to Step 1)

If you prefer not to use Git integration:

```bash
git clone https://github.com/DevJel/Portfolio_Version_5.git
cd Portfolio_Version_5
npm install
npx wrangler login          # same account as V4
npm run deploy              # wrangler pages deploy . --project-name jelvan-portfolio-v5
```

First run may create the Pages project under the logged-in account. Still complete Steps 2–4 for D1 and admin.

---

## Step 6 — Custom domain (optional)

1. **jelvan-portfolio-v5** → **Custom domains** → Add e.g. `portfolio.jelvan.pro`.
2. Follow DNS instructions in the same Cloudflare zone.
3. Set `SITE_ORIGIN` to `https://portfolio.jelvan.pro`.
4. Update `sitemap.xml` / canonical URLs if you use a custom domain long-term.

Leave V4 on `jelvan-portfolio-introduction.pages.dev` (or its own domain).

---

## Step 7 — Verify release checklist

- [ ] Pages production deployment status = **Success** for latest `main` commit SHA
- [ ] Homepage loads: **Hi, I'm JELVAN.** + intro video
- [ ] Projects section and case-study expand work on mobile and desktop
- [ ] `/showcase/` and `/docs/case-studies/` reachable
- [ ] `POST /api/contact` returns JSON (with D1: message stored)
- [ ] `/admin/` login works with `ADMIN_PASSWORD`
- [ ] Dashboard can create a **draft** project and **publish** research
- [ ] Profile save updates via `GET /api/public/content`
- [ ] 404 page uses dark theme

**Note:** A green GitHub push alone does not prove Cloudflare deployed that commit. Confirm the **deployment SHA** in the Pages dashboard.

---

## Optional — contact email (MAILER)

Same pattern as V4 mailer, in this account only:

1. Deploy a Worker e.g. `jelvan-portfolio-v5-mailer` with SES secrets.
2. Pages → **jelvan-portfolio-v5** → service binding:
   - Name: `MAILER`
   - Service: `jelvan-portfolio-v5-mailer`

Without MAILER, contact still validates and can store in D1; email send is skipped.

---

## Local preview

```bash
npm install
npm run dev          # static site :8080
npm run pages:dev    # Pages + Functions :8788 (needs wrangler + local D1 if testing admin)
```

Admin and contact APIs need Functions (`pages:dev`) and a local/remote D1 binding to fully test.

---

## Rollback

**Workers & Pages** → **jelvan-portfolio-v5** → **Deployments** → promote a previous successful deployment.  
Do not rewrite Git history only to roll back production.

---

## Quick command summary

```bash
# Login (same account as V4)
npx wrangler login

# Database
npx wrangler d1 create portfolio-v5-db
npx wrangler d1 execute portfolio-v5-db --remote --file=./db/schema.sql

# Secrets
npx wrangler pages secret put ADMIN_PASSWORD --project-name jelvan-portfolio-v5
npx wrangler pages secret put ADMIN_EMAIL --project-name jelvan-portfolio-v5

# Deploy from repo root
npm run deploy
```

After Git is connected, every push to **`main`** triggers a new production deploy automatically.
