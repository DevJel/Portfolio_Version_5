# Jelvan Ricolcol — Portfolio Version 5

**Hi, I'm JELVAN.** AI Engineer · Full Stack Developer · HR Tech Builder.

- **Live (planned):** https://portfolio.jelvan.pro  
- **Repo:** https://github.com/DevJel/Portfolio_Version_5  
- **Intro video:** same Cloudinary source as [Portfolio V4](https://github.com/DevJel/Portfolio_Version_4.0)

## What’s complete

| Item | Status |
|------|--------|
| Introduction video (top of page) | Same V4 Cloudinary URL |
| Greeting | **Hi, I'm JELVAN.** |
| Featured project | **IM THE CEO — Multi-Agent CEO** |
| Projects from real repos | LeadMASTER, JelHR, PROCTORAVA, AI API Store Hub, Watchtower, store, knowledge, BOLEKpad |
| Structured data | `data/projects.json` |
| Contact API + D1/Turso schema | Ready |
| Cloudflare / Wrangler deploy docs | Ready |

## Featured: Multi-Agent CEO

Based on [IM_THE_CEO_MCP](https://github.com/DevJel/IM_THE_CEO_MCP) — multi-agent orchestration with AI workers for every department, Golden Rule policy stack, daily branded reports, Philippine compliance tools, and CEO approval gates for high-risk decisions.

## Quick start

```bash
git clone https://github.com/DevJel/Portfolio_Version_5.git
cd Portfolio_Version_5
npm install
npm run dev
```

Open http://localhost:8080 — intro video and project cards load immediately.

## Deploy

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md).

```bash
npx wrangler d1 create portfolio-v5-db
npm run db:migrate
npm run deploy
```

## Structure

```text
index.html                 # Intro video + Hi I'm JELVAN + projects
data/projects.json         # Full project catalog
showcase/multi-agent-ceo/  # Featured AI agents project
functions/api/contact.js   # Contact API
db/schema.sql              # D1 / Turso
wrangler.toml
docs/
```

**Owner:** DevJel (Jelvan Ricolcol) · **Visibility:** Public
