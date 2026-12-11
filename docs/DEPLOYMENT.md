# Deployment — Portfolio Version 5

Deploy **in the same Cloudflare account** as Portfolio V4.

| | V4 (existing) | V5 (this repo) |
|--|---------------|----------------|
| **Pages project** | `jelvan-portfolio-introduction` | `jelvan-portfolio-v5` |
| **Repo** | `DevJel/Portfolio_Version_4.0` | `DevJel/Portfolio_Version_5` |
| **Branch** | `main` | `main` |
| **Build** | none (static root) | none (static root) |
| **URL** | https://jelvan-portfolio-introduction.pages.dev/ | https://jelvan-portfolio-v5.pages.dev/ |

Do **not** replace the V4 project. Create a **new** Pages project alongside it in the same account.

---

## Option A — Cloudflare Dashboard (recommended, Git-connected)

1. Open [Cloudflare Dashboard](https://dash.cloudflare.com/) → log into the **same account** that hosts `jelvan-portfolio-introduction`.
2. **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select GitHub → `DevJel/Portfolio_Version_5`.
4. Configure:
   - **Project name:** `jelvan-portfolio-v5`
   - **Production branch:** `main`
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (repository root)
5. **Save and Deploy**.
6. After the first deploy succeeds, open:  
   `https://jelvan-portfolio-v5.pages.dev/`

### Optional: D1 for contact form

Still in the same account:

```bash
npx wrangler login
npx wrangler d1 create portfolio-v5-db
```

Copy `database_id` into `wrangler.toml` (or set the binding in the Pages project settings):

- Binding name: `DB`
- Database: `portfolio-v5-db`

Apply schema:

```bash
npx wrangler d1 execute portfolio-v5-db --remote --file=./db/schema.sql
```

Pages → project **jelvan-portfolio-v5** → Settings → Variables:

- `CONTACT_TO` = `hello@work.jelvan.pro`
- `SITE_ORIGIN` = `https://jelvan-portfolio-v5.pages.dev` (or your custom domain later)

---

## Option B — CLI deploy (same account)

From your machine (must be logged into the V4 account):

```bash
git clone https://github.com/DevJel/Portfolio_Version_5.git
cd Portfolio_Version_5
npm install
npx wrangler login
# Confirm the account that lists jelvan-portfolio-introduction
npm run deploy
# → wrangler pages deploy . --project-name jelvan-portfolio-v5
```

First run may prompt to create the Pages project; accept so it is created under the logged-in account.

---

## Custom domain (optional)

Pages → **jelvan-portfolio-v5** → **Custom domains** → e.g. `portfolio.jelvan.pro`  
Then set `SITE_ORIGIN` to that domain and update `sitemap.xml` if needed.

V4 can keep `jelvan-portfolio-introduction.pages.dev` (and any domain already attached to V4).

---

## Contact API notes

- Endpoint: `POST /api/contact` (`functions/api/contact.js`)
- Works without D1 for basic validation; **persisting** messages needs the `DB` binding
- Optional mailer: deploy a Worker named `jelvan-portfolio-v5-mailer` in the **same** account and add a service binding `MAILER` (same pattern as V4’s `jelvan-portfolio-v4-mailer`)

---

## Verify release

1. Cloudflare Pages shows a successful production deployment for the latest `main` SHA.
2. Open homepage — intro video and **Hi, I'm JELVAN.**
3. Open `#projects` and a case-study expand.
4. Hit `/showcase/` docs paths if linked.
5. A green GitHub commit alone does **not** prove Cloudflare deployed it — check the Pages deployment SHA.

## Rollback

Use Cloudflare Pages deployment history for this project only. Do not rewrite Git history to roll back production.
