# Jelvan Ricolcol — Portfolio Version 5

**Hi, I'm JELVAN.** AI Engineer · Full Stack Developer · HR Tech Builder.

- **Repo:** https://github.com/DevJel/Portfolio_Version_5  
- **Deploy target (same CF account as V4):** Pages project `jelvan-portfolio-v5`  
- **Expected URL:** https://jelvan-portfolio-v5.pages.dev/  
- **V4 (do not replace):** https://jelvan-portfolio-introduction.pages.dev/

## Deploy (same account as V4)

Full steps: **[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)**

**Dashboard (Git-connected):**
1. Cloudflare Dashboard → **same account** as `jelvan-portfolio-introduction`
2. Workers & Pages → Create → Connect Git → `DevJel/Portfolio_Version_5`
3. Project name: `jelvan-portfolio-v5` · branch `main` · **no build command** · output `/`
4. Save and Deploy

**CLI:**
```bash
npx wrangler login   # must be the V4 account
npm run deploy       # pages deploy → jelvan-portfolio-v5
```

## What’s complete

| Item | Status |
|------|--------|
| Intro video (same Cloudinary as V4) | Done |
| Hi, I'm JELVAN. | Done |
| Featured Multi-Agent CEO + projects | Done |
| Case studies + showcase docs | Done |
| Contact API + D1 schema scaffold | Done |
| Cloudflare deploy config | Ready |

## Local preview

```bash
npm install
npm run dev
```

## Structure

```text
index.html                 # Intro + projects
data/projects.json
showcase/                  # Per-project documentation
docs/case-studies/
functions/api/contact.js
wrangler.toml              # jelvan-portfolio-v5
```

**Owner:** DevJel (Jelvan Ricolcol) · **Visibility:** Public
