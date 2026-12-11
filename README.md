# Jelvan Ricolcol — Portfolio Version 5

**Next-generation portfolio** with refined theme, modular showcase system, and Cloudflare-ready architecture.

> Successor to [Portfolio_Version_4.0](https://github.com/DevJel/Portfolio_Version_4.0)

- **Live site (planned):** https://portfolio.jelvan.pro
- **Repository:** https://github.com/DevJel/Portfolio_Version_5
- **Production branch:** `main`
- **Contact:** [rjelvan.bdm@operavaglobal.com](mailto:rjelvan.bdm@operavaglobal.com)

## Theme Direction (V5)

- Cleaner visual hierarchy and stronger focus on projects
- Improved dark / monochrome foundation with subtle accent options
- Faster load (leaner assets + better critical CSS)
- Stronger project storytelling (case-study style showcases)
- Ready for GitHub Pages / Cloudflare Pages + optional Workers

## Planned Experience

- Premium introduction / hero
- Project grid with cover carousels (desktop + mobile)
- Dedicated project showcase pages under `/showcase/`
- Shared accessible navigation
- Contact page with form protection
- Resume access + SEO / OG metadata / custom 404

## Repository Structure (Themed Folder Layout)

```text
Portfolio_Version_5/
├── index.html                 # Main introduction page
├── contact/
│   └── index.html             # Contact page
├── showcase/                  # Project case studies
│   ├── leadmaster/
│   ├── proctorava/
│   ├── jels-kitchenwares/
│   ├── hr-information-system/
│   ├── master-ai/
│   ├── knowledge-center/
│   ├── bolekpad/
│   ├── online-printing-store/
│   └── developers-playground/
├── assets/
│   ├── css/
│   │   ├── v5-base.css
│   │   ├── v5-navigation.css
│   │   └── v5-contact.css
│   ├── js/
│   │   ├── v5-navigation.js
│   │   └── v5-contact.js
│   ├── project-covers/        # SVG / image covers
│   ├── screenshots/           # Mac-style / device previews
│   └── media/                 # Video / intro assets
├── functions/
│   └── api/
│       └── contact.js         # Pages Function (contact)
├── worker/                    # Optional mailer / edge workers
├── docs/
│   ├── CONTENT-GUIDE.md
│   ├── DEPLOYMENT.md
│   └── THEME.md               # V5 design tokens & rules
├── scripts/
│   └── validate-site.mjs
├── .github/
│   └── workflows/
│       └── quality.yml
├── 404.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── _headers
├── wrangler.jsonc
├── CHANGELOG.md
├── CONTRIBUTING.md
├── SECURITY.md
└── Jelvan_Ricolcol_Resume.pdf
```

## Getting Started

1. Clone the repo
2. Serve the root with any static server:

```bash
python3 -m http.server 8080
# or
npx serve .
```

3. Open http://localhost:8080

## Status

**Scaffold ready.** Core pages, assets, and Cloudflare configuration will be added next.

## Related Repositories

| Version | Repo |
|---------|------|
| V4 (current live) | [Portfolio_Version_4.0](https://github.com/DevJel/Portfolio_Version_4.0) |
| V5 (this) | [Portfolio_Version_5](https://github.com/DevJel/Portfolio_Version_5) |

---

**Owner:** DevJel (Jelvan Ricolcol)  
**Visibility:** Public  
**Theme:** Portfolio Version 5 — modular, performance-focused, showcase-driven
