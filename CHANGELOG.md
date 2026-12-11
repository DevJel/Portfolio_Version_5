# Changelog — Portfolio Version 5

## [5.0.0] — 2026-12-12

### Added
- Exact glass-folder portfolio UI conversion from attached React artifact
  (folders, themes, paper-fold sounds, ripple canvas, tabs, overlays, MCP playground, contact UI)
- `index.html` app shell + `assets/js/boot.js` loader
- Cloudflare Pages + Wrangler configuration (`wrangler.toml`)
- Pages Function `POST /api/contact` with honeypot, rate limit, CORS
- D1 / Turso-compatible schema (`db/schema.sql`)
- Security `_headers`, `robots.txt`, `sitemap.xml`, favicon
- Docs: THEME, CONTENT-GUIDE, DEPLOYMENT, COMPLETE
- `package.json` scripts: dev, pages:dev, deploy, db:migrate

### Notes
- Full CSS + compressed JS parts should be placed under `assets/` for production (see README)
- Set D1 `database_id` before remote migrate / deploy
