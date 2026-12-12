# Admin dashboard — Portfolio V5

Private admin UI to:

- **Post & publish projects** directly
- **Publish researched** notes / write-ups
- **Edit portfolio & resume** information (name, headline, skills, experience, resume PDF URL, etc.)

## URLs

| Page | Path |
|------|------|
| Login | `/admin/` |
| Dashboard | `/admin/dashboard.html` |

## Cloudflare setup (same account as V4)

1. **D1 database** (required for admin):

```bash
npx wrangler d1 create portfolio-v5-db
npx wrangler d1 execute portfolio-v5-db --remote --file=./db/schema.sql
```

Bind in Pages project **jelvan-portfolio-v5**:

- Binding name: `DB`
- Database: `portfolio-v5-db`

Uncomment `[[d1_databases]]` in `wrangler.toml` and set `database_id`.

2. **Secrets** (Pages → Settings → Environment variables / Secrets):

| Name | Purpose |
|------|---------|
| `ADMIN_PASSWORD` | Login password (**required**) |
| `ADMIN_EMAIL` | Optional — if set, login email must match |
| `SITE_ORIGIN` | e.g. `https://jelvan-portfolio-v5.pages.dev` |
| `CONTACT_TO` | Contact form recipient |

```bash
npx wrangler pages secret put ADMIN_PASSWORD --project-name jelvan-portfolio-v5
npx wrangler pages secret put ADMIN_EMAIL --project-name jelvan-portfolio-v5
```

3. Redeploy after binding DB and secrets.

## API map

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| POST | `/api/admin/login` | — | Set session cookie |
| POST | `/api/admin/logout` | session | Clear session |
| GET | `/api/admin/me` | session | Session check |
| GET/POST/PUT/DELETE | `/api/admin/projects` | session | Projects CRUD |
| GET/POST/PUT/DELETE | `/api/admin/research` | session | Research CRUD |
| GET/PUT | `/api/admin/profile` | GET public-ish / PUT session | Profile & resume |
| GET | `/api/public/content` | — | Published projects, research, profile |

Sessions: HttpOnly cookie `v5_admin`, 7-day expiry, token hash stored in D1.

## Security notes

- `/admin/*` is `noindex`.
- Do not commit `ADMIN_PASSWORD`.
- Prefer a strong unique password; rotate if exposed.
- Optional: restrict `/admin` with Cloudflare Access on the same account.

## Workflow

1. Open `/admin/` → sign in.
2. **Projects** tab → fill form → status **Published** → Save.
3. **Research** tab → write notes → **Published** → Save.
4. **Profile & resume** → update name, headline, about, skills JSON, experience JSON, resume PDF URL → Save.
5. Public site can load dynamic content via `GET /api/public/content` (static homepage remains available without DB).
