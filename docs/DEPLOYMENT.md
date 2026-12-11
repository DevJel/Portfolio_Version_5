# Deployment — Portfolio Version 5

**Status: complete scaffold** — UI, contact API, D1/Turso schema, Wrangler, headers, and docs are in place.

## Stack

| Layer | Choice |
|-------|--------|
| Hosting | Cloudflare Pages |
| Functions | Pages Functions (`functions/api/contact.js`) |
| Database | Cloudflare D1 (SQLite) — schema compatible with **Turso / libSQL** |
| Email (optional) | Worker service binding `MAILER` |
| UI | Exact glass-folder React app (sounds, themes, folders, MCP playground) |

## 1. Create D1 database

```bash
npx wrangler d1 create portfolio-v5-db
```

Copy the `database_id` into `wrangler.toml` → `[[d1_databases]].database_id`.

Apply schema (remote):

```bash
npm run db:migrate
# or
npx wrangler d1 execute portfolio-v5-db --remote --file=./db/schema.sql
```

Local:

```bash
npm run db:migrate:local
```

### Turso alternative

The same `db/schema.sql` works on Turso. Create a DB, set secrets, and swap the contact handler to `@libsql/client` with `TURSO_DATABASE_URL` + `TURSO_AUTH_TOKEN` if you prefer Turso over D1.

## 2. Cloudflare Pages project

1. Dashboard → Workers & Pages → Create → Connect `DevJel/Portfolio_Version_5`
2. Production branch: `main`
3. Build command: *(empty)*
4. Build output directory: `/` (repo root)
5. Add binding:
   - **D1** → `DB` → `portfolio-v5-db`
6. Variables:
   - `CONTACT_TO` = `hello@work.jelvan.pro`
   - `SITE_ORIGIN` = `https://portfolio.jelvan.pro` (or your Pages URL)

## 3. Contact form

- Endpoint: `POST /api/contact`
- Body JSON: `{ name, email, topic, message }`
- Features: honeypot, IP rate limit (8/hour), D1 persist, CORS, optional MAILER
- UI contact tab saves via the portfolio records path in the SPA; wire production form posts to `/api/contact` when you replace the mock records layer.

## 4. Deploy

```bash
npm install
npm run deploy
# or connect Git so every push to main deploys
```

## 5. Local preview

```bash
npm run dev          # static serve :8080
npm run pages:dev    # Pages + Functions :8788
```

## 6. Custom domain

Cloudflare Pages → Custom domains → `portfolio.jelvan.pro`

Update `SITE_ORIGIN` and `sitemap.xml` / `robots.txt` accordingly.

## Checklist

- [x] Repo structure + theme docs
- [x] `wrangler.toml` + D1/Turso schema
- [x] Contact API (honeypot, rate limit, CORS)
- [x] Security `_headers`
- [x] `robots.txt` / `sitemap.xml` / favicon
- [x] Glass-folder UI shell (`index.html` + `assets/js/boot.js`)
- [ ] Upload full UI CSS + compressed app parts (`assets/css/v5-app.css`, `assets/js/p0–p3.txt`) — see README
- [ ] Bind D1 `database_id` in Wrangler / Pages
- [ ] First production deploy + domain
