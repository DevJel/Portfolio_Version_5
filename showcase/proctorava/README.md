# Showcase: PROCTORAVA

**Tagline:** Learning management, proctored assessments, and verified credentials.

| | |
|--|--|
| **Category** | LMS · Assessments |
| **Live** | https://proctorava.pages.dev |
| **Repo** | [Proctorava](https://github.com/DevJel/Proctorava) |
| **Case study** | [docs/case-studies/proctorava.md](../../docs/case-studies/proctorava.md) |
| **Stack** | Cloudflare Pages, Workers, D1, SES |
| **Operator** | Operava Global Solutions |

---

## Overview

PROCTORAVA combines first-party assessments, proctored skills testing, verified results, and a multi-organization learning marketplace. PROCTORAVA retains ownership of its assessment and certification catalog while verified schools and companies manage their own courses.

## Features

### Assessments
- **Twelve first-party assessments** — core catalog owned and controlled by PROCTORAVA
- Assessment covers, seals, and brand assets in the application
- Catalog cannot be casually changed or deleted (validation workflow checks)

### Guest practice
- Browse assessments without signing in
- Explicit unproctored guest practice session
- No email verification required for guest practice
- Results stay in the current browser
- **Not official and not certificate-eligible**

### Official / proctored path
- Separate workflow for organization and employer assessments
- Certificate-eligible path distinct from guest practice

### Marketplace model
- Verified organizations manage their own courses after verification
- Platform retains control of first-party assessment catalog

### Authentication (architecture)
- Roles: learner, organization/educator, Super Admin
- Passwordless email OTP design
- Worker router + D1 session migrations
- Production readiness requires provisioned Worker, D1, SES, secrets, and e2e tests

## Repository layout (source)

| Path | Purpose |
|------|---------|
| `index.html` | Assessment application |
| `assets/img/` | Brand, covers, seals |
| `worker/src/` | API router and auth |
| `worker/migrations/` | D1 schema including sessions |
| `docs/` | LMS architecture, auth, security, deployment |

## Boundaries

- Do not claim production authentication is live until Worker, D1, SES, and full e2e verification pass.
- Payments remain a separate integration.
- GitHub Pages is not the host; Cloudflare Pages is the production frontend target.
