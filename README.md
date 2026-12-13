# Jelvan Ricolcol — Portfolio Version 5

**Hi, I'm JELVAN.** AI Engineer · Full Stack Developer · HR Tech Builder.

- **Repo:** https://github.com/DevJel/Portfolio_Version_5
- **Cloudflare Pages:** `jelvan-portfolio-v5` (Portfolio 5 account)
- **Live URL:** https://jelvan-portfolio-v5.pages.dev/
- **Production branch:** `main`
- **Admin:** `/admin/` (requires the encrypted `ADMIN_PASSWORD` secret)
- **V4:** remains separate and unchanged.

## Deployment

The V5 Pages project is connected to this GitHub repository and deploys from `main`. Build command is empty; output directory is the repository root (`.`). The project uses the D1 database `portfolio-v5-db` through the `DB` binding in both production and preview.

See **[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)** for the verified Cloudflare account, database configuration, remaining secrets, validation, smoke tests, and rollback procedure. Admin email notifications require a separately configured `MAILER` service binding.

## Local development

```bash
npm install
npm run dev
```

Validate before release:

```bash
npm run validate
```

## What’s included

| Area | Status |
|---|---|
| Intro video and personal profile | Included |
| Projects, case studies, showcase docs | Included |
| Responsive theme | Included |
| Contact API and D1 persistence | Configured; verify with a live insert test |
| Admin: projects, research, profile/resume | Requires `ADMIN_PASSWORD` setup and smoke test |
| Contact email notifications | Requires `MAILER` service binding |
| Cloudflare Pages deployment | Connected to `main` |

**Owner:** DevJel (Jelvan Ricolcol) · **Visibility:** Public


Cloudflare Pages watches the full repository (all paths are included with `**/*`), so changes to site files, Functions, and deployment configuration can trigger the normal deployment workflow.

Deployment trigger: the README path is explicitly included in the Cloudflare Pages source filter.

Cloudflare Pages source path filters include both root-level and nested repository files.
