# Jelvan Ricolcol — Portfolio Version 5

**Hi, I'm JELVAN.** AI Engineer · Full Stack Developer · HR Tech Builder.

- **Repo:** https://github.com/DevJel/Portfolio_Version_5  
- **Pages project (same CF account as V4):** `jelvan-portfolio-v5`  
- **URL:** https://jelvan-portfolio-v5.pages.dev/  
- **Admin:** `/admin/` · **V4 (unchanged):** https://jelvan-portfolio-introduction.pages.dev/

## Deployment steps (same account as V4)

Full guide: **[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)** · Admin: **[docs/ADMIN.md](./docs/ADMIN.md)**

### 1. Create Pages project
1. [Cloudflare Dashboard](https://dash.cloudflare.com/) → account that has `jelvan-portfolio-introduction`
2. **Workers & Pages** → **Create** → **Connect to Git** → `DevJel/Portfolio_Version_5`
3. Project name: **`jelvan-portfolio-v5`** · branch **`main`** · build command **empty** · output **`/`**
4. **Save and Deploy** → https://jelvan-portfolio-v5.pages.dev/

### 2. D1 database
```bash
npx wrangler login
npx wrangler d1 create portfolio-v5-db
npx wrangler d1 execute portfolio-v5-db --remote --file=./db/schema.sql
```
Bind as **`DB`** on the Pages project.

### 3. Variables & secrets
| Name | Notes |
|------|--------|
| `SITE_ORIGIN` | `https://jelvan-portfolio-v5.pages.dev` |
| `CONTACT_TO` | e.g. `hello@work.jelvan.pro` |
| `ADMIN_PASSWORD` | **Secret** — required for `/admin` |
| `ADMIN_EMAIL` | **Secret** — optional email lock |

```bash
npx wrangler pages secret put ADMIN_PASSWORD --project-name jelvan-portfolio-v5
```

### 4. CLI deploy (optional)
```bash
npm install && npx wrangler login && npm run deploy
```

### 5. Verify
Homepage, mobile layout, `/admin/` login, contact API, publish a draft project from the dashboard.

## Local preview

```bash
npm install
npm run dev
```

## What’s included

| Area | Status |
|------|--------|
| Intro video + Hi, I'm JELVAN | Done |
| Projects, case studies, showcase docs | Done |
| Responsive theme (`#0a0a0a` / `#e2482a`) | Done |
| Contact API | Done |
| Admin: projects, research, profile/resume | Done |
| Deploy docs | Done |

**Owner:** DevJel (Jelvan Ricolcol) · **Visibility:** Public
