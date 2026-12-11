# Deployment — Portfolio Version 5

## Recommended Stack

- **Hosting:** Cloudflare Pages (or GitHub Pages)
- **Branch:** `main`
- **Build command:** none (static HTML)
- **Output directory:** `/` (repository root)

## Cloudflare Pages

1. Connect repository `DevJel/Portfolio_Version_5`
2. Set production branch to `main`
3. No build step required
4. Add Pages Function binding for contact (when ready):
   - Service binding `MAILER` → dedicated mailer Worker
   - Env var `CONTACT_TO`

## Local Preview

```bash
python3 -m http.server 8080
```

Contact form email delivery requires Cloudflare bindings and secrets — local static serve will not send mail.

## Checklist before go-live

- [ ] `index.html` and all showcase routes present
- [ ] `sitemap.xml` and `robots.txt` updated
- [ ] `_headers` security headers in place
- [ ] Favicon + OG metadata
- [ ] 404 page
- [ ] Contact form + spam protection tested
