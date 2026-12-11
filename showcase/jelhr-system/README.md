# Showcase: JelHR System

**Tagline:** Multi-tenant Human Resources Information System on Cloudflare.

| | |
|--|--|
| **Category** | HR · Multi-tenant |
| **Live** | https://jelhr-system-213.pages.dev |
| **Repo** | [jelhr-system](https://github.com/DevJel/jelhr-system) |
| **Case study** | [docs/case-studies/jelhr-system.md](../../docs/case-studies/jelhr-system.md) |
| **Stack** | Cloudflare Pages + Functions, D1, R2, Workers AI, Vectorize, SES |

---

## Overview

JelHR supports the employee lifecycle for multiple organizations: recruitment, onboarding, time tracking, documents, electronic signatures, communications, and offboarding — with server-side tenant isolation and advisory AI that must not make employment decisions alone.

## Feature areas

| Domain | Capabilities |
|--------|--------------|
| **Organization admin** | Org creation, owner/admin provisioning, entitlements, AI quotas |
| **Recruitment** | Job postings, applicants, stages, interviews, AI-assisted screening, hire conversion |
| **Public careers** | Branded listings, applications, privacy acceptance, honeypot, rate limits, optional Turnstile |
| **People directory** | Profiles, departments, managers, status, former-employee contacts |
| **Onboarding** | Standard/custom tasks, ownership, due dates, completion |
| **Time** | Clock in/out, breaks, manager/HR review |
| **Offboarding** | Cases, checklist, approvals, exit interview, assets, access termination |
| **Documents** | Résumés, paperwork, private R2 storage, metadata |
| **E-signatures** | Templates, consent, typed/drawn signatures, fingerprints, events |
| **Communications** | Drafts, consent-aware sends, batch, delivery status |
| **Auth & security** | Password sessions, MFA/TOTP, passkeys, email OTP, OIDC SSO design, audit logs |
| **AI assistant** | Drafting, rewriting, job descriptions, screening help, document explanation (advisory only) |

## Architecture (portfolio view)

```text
Browser → Cloudflare Pages (static UI)
              │ /api/*
              ▼
         Pages Functions
    ┌─────┼─────┬──────┬────────┐
   D1    R2   Workers AI  Vectorize  Mailer Worker → SES
```

- **D1** — relational system of record (`jelhr-system-db`)
- **R2** — private files (`jelhr-files`), org-namespaced keys
- **MAILER** — internal service binding; SMTP credentials in Secrets Store

## AI policy

AI output is advisory. Authorized humans must review before reject, hire, status change, or legal/HR communications.

## Boundaries

- README release boundary: v0.4 frontend features may be on a branch while production UI lags.
- Payroll, full leave, and cross-system sync are not claimed as complete product areas.
- Platform admin initialization, production SES, and Turnstile remain go-live checklist items.

## Health

Production health endpoint is documented on the Pages deployment (`/api/health`).
