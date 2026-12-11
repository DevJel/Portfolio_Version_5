# Case Study: JelHR System

**Category:** HRIS · Multi-tenant  
**Repo:** [jelhr-system](https://github.com/DevJel/jelhr-system)  
**Live:** https://jelhr-system-213.pages.dev  
**Stack:** Cloudflare Pages + Functions, D1, R2, Workers AI, Vectorize, internal SES mailer Worker

---

## Context

HR work spans recruitment through offboarding. Spreadsheets and disconnected tools break tenant isolation, auditability, and day-to-day workflows.

## Problem

- Need one product surface for jobs, applicants, employees, time, documents, and offboarding.
- Multi-organization tenancy must be enforced server-side, not only in the UI.
- AI can draft and screen — it must not autonomously reject candidates or change employment status.
- Files (résumés, paperwork) must stay private per organization.

## Solution

JelHR is a multi-tenant HRIS on Cloudflare:

1. **Pages frontend** — static HTML/CSS/ES modules (no SPA framework dependency in current declaration).
2. **Pages Functions API** — session auth, RBAC, tenant-scoped queries, audit logging.
3. **D1** — relational system of record (`jelhr-system-db`).
4. **R2** — private file objects (`jelhr-files`); keys namespaced by organization.
5. **Workers AI + Vectorize** — advisory HR drafting, screening assistance, optional knowledge retrieval.
6. **Mailer service binding** — internal Worker uses Secrets Store + AWS SES SMTP (ap-southeast-2); not a public mailer endpoint.
7. **Lifecycle coverage** — publish job → apply → screen/interview → hire → onboard → time → documents/signatures → offboard.

## Outcomes

- Deployed production Pages project on the Operava business Cloudflare account.
- Authenticated time and onboarding pages backed by APIs (not browser-only demo data).
- Documented architecture, RBAC, security headers, and release gates.

## Boundaries

- v0.4 frontend features may ship on a branch while production UI lags — README release boundary must be respected.
- Platform admin initialization, real SES, and Turnstile remain go-live checklist items.
- Payroll, leave, and full cross-system sync are out of current scope claims.

## Links

- Architecture and deployment docs in the jelhr-system repository
- Health endpoint on the Pages deployment for ops checks
