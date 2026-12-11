# Case Study: LeadMASTER

**Category:** Email Workspace · Developer API · AI Assist  
**Repo:** [LeadMASTER](https://github.com/DevJel/LeadMASTER)  
**Live:** https://leadmaster.jelvan.pro  
**Stack:** Cloudflare Workers, D1, R2, AWS SES, SNS delivery events, Workers AI

---

## Context

Product email needs isolation from personal and company forwarding, plus a developer-facing API that never crosses account boundaries.

## Problem

- Mixed inboxes and shared SMTP make ownership and compliance unclear.
- “Accepted by SES” is not the same as delivered or read.
- AI reply suggestions must stay human-reviewed.
- API keys must be account-scoped — no platform-wide secret that can read another tenant’s mail.

## Solution

LeadMASTER is a dedicated email workspace and integration service:

1. **Human admin auth** — password, security verification, email OTP; session resolves a single configured administrator identity in the current rollout.
2. **Account model** — opaque account ID; API keys, webhooks, and email requests are owned by that account. Cross-account access is rejected.
3. **Outbound** — dashboard and API submit to a send queue; SES SMTP; bulk dashboard sends paced via a coordinator (documented recipient-rate design).
4. **Inbound** — only `app@leadmaster.jelvan.pro` is captured (exact Email Routing rule); original stored in R2, metadata in D1. Existing `jelvan.pro` / `operavaglobal.com` forwarding is unchanged.
5. **Delivery events** — SES configuration set + SNS for sent, delivered, bounce, complaint, delay, reject, failure.
6. **AI** — Workers AI draft suggestions using related thread context; a person reviews before send.
7. **Ops** — daily reporter / auto-heal checks with documented status colors and remediation boundaries.

## Outcomes

- Production UI and docs at leadmaster.jelvan.pro.
- Account-scoped REST API (`/api/v1/accounts/{account_id}/…`).
- Clear delivery semantics (waiting → sending → sent → delivered / bounce / complaint).
- Machine-readable agent instructions via `llms.txt`.

## Boundaries

- Self-service registration and multi-member orgs are not claimed as live.
- MCP prototype is experimental and not mounted in production.
- Attachment extraction as first-class objects is not yet available (original email retained).

## Links

- Feature index: repo `docs/FEATURES.md`
- API: `docs/API.md`
- Mail workflow: `docs/MAIL_WORKFLOW.md`
