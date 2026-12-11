# Jelvan Ric — Portfolio Version 5

**Glass-folder portfolio** with interactive themes, paper-fold sounds, MCP playground, and Cloudflare edge stack.

> Successor to [Portfolio_Version_4.0](https://github.com/DevJel/Portfolio_Version_4.0)  
> UI based on the attached interactive React artifact (exact features preserved).

- **Live (planned):** https://portfolio.jelvan.pro  
- **Repo:** https://github.com/DevJel/Portfolio_Version_5  
- **Contact:** rjelvan.bdm@operavaglobal.com

## Status: platform complete · UI assets finalize

| Area | State |
|------|--------|
| Glass folders, themes, sounds, tabs, overlays, MCP playground | App bundle (from attached UI) |
| Cloudflare Pages + Wrangler | Ready |
| Contact API + honeypot + rate limit | Ready |
| D1 / Turso schema | Ready |
| Docs (theme, content, deployment, complete map) | Ready |

See [docs/COMPLETE.md](./docs/COMPLETE.md) and [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md).

## Exact UI features retained

- Four folders: **AI Engineer**, **Full Stack Developer**, **HR**, **MCP Lab**
- Open/close animation, paper-fold audio, theme-colored glow
- Smoke / water-ripple canvas background
- Light/dark tone, sound toggle
- Bottom dock: Home · Folders · Projects · MCP · Contact
- Full-page file overlays with prev/next
- Project case studies, stacks, MCP tool playground
- Contact form UI

## Stack

```text
Cloudflare Pages  →  static UI
Pages Function    →  POST /api/contact
D1 (or Turso)     →  contact_messages + rate table
Optional Worker   →  email (MAILER binding)
```

## Quick start

```bash
git clone https://github.com/DevJel/Portfolio_Version_5.git
cd Portfolio_Version_5
npm install
npm run dev          # http://localhost:8080
# Functions locally:
npm run pages:dev    # http://localhost:8788
```

## Deploy

1. `npx wrangler d1 create portfolio-v5-db` → paste id into `wrangler.toml`
2. `npm run db:migrate`
3. Connect repo in Cloudflare Pages (output dir `/`, no build command)
4. Bind D1 as `DB`; set `CONTACT_TO` + `SITE_ORIGIN`
5. `npm run deploy` or push to `main`

## UI asset install (exact attached app)

The interactive app is large. After clone, place:

- `assets/css/v5-app.css` — full styles from the artifact  
- `assets/js/p0.txt` … `p3.txt` — compressed app parts  
- Loader already at `assets/js/boot.js`  
- Shell at `index.html`

Or drop the single-file build as `index.html` (self-contained) for the fastest path.

## Structure

```text
├── index.html
├── assets/css/v5-app.css
├── assets/js/boot.js          # decompress + import app
├── assets/js/p0.txt … p3.txt  # deflate-raw app parts
├── functions/api/contact.js
├── db/schema.sql              # D1 + Turso compatible
├── wrangler.toml
├── _headers
├── docs/
│   ├── THEME.md
│   ├── CONTENT-GUIDE.md
│   ├── DEPLOYMENT.md
│   └── COMPLETE.md
├── package.json
└── …
```

## Related

| Version | Repo |
|---------|------|
| V4 | [Portfolio_Version_4.0](https://github.com/DevJel/Portfolio_Version_4.0) |
| V5 | [Portfolio_Version_5](https://github.com/DevJel/Portfolio_Version_5) |

**Owner:** DevJel (Jelvan Ric) · **Visibility:** Public
