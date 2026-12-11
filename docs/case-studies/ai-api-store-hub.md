# Case Study: AI API Store Hub

**Category:** AI Platform · Billing · Metered API  
**Repo:** [ai-api-store-hub](https://github.com/DevJel/ai-api-store-hub)  
**Operator:** Operava Technologies  
**Stack:** Cloudflare Workers, Workers AI, AI Gateway, D1, PayMongo

---

## Context

Selling AI inference needs prepaid control, hashed keys, auditable margin, and webhook-confirmed payments — not browser redirects that credit wallets.

## Problem

- Meter usage without exposing provider credentials to customers.
- Prepaid wallet with a clear minimum top-up (PHP 100).
- Gross margin target 30% using cost/0.70 pricing — not a vague markup.
- Admin must suspend users, adjust wallets with reason, and audit every change.

## Solution

1. **Self-service console** — register/login, profile, API key generate/revoke, wallet, PayMongo top-up, usage summary.
2. **Keys** — platform-generated; only hashes stored.
3. **Payments** — PayMongo Hosted Checkout v2; wallet credit only after signed webhook `checkout_session.payment.paid`.
4. **Inference** — `POST /v1/chat/completions` metered against wallet; routing via dedicated AI Gateway id.
5. **Admin** — `/admin` gated by `ADMIN_EMAIL` secret match; suspension revokes keys; adjustments cannot go negative; `admin_audit_log` + immutable revenue allocation (30% platform / 70% provider in centavos).

## Outcomes

- End-to-end product model for a PHP-priced AI API store.
- Clear separation of session routes vs API-key routes.
- Accounting allocations recorded per metered request (not automatic bank payouts).

## Boundaries

- Live payments require production D1, AI Gateway, PayMongo live credentials, and tests for duplicate webhooks, failed checkout, replay, and insufficient balance.

## Links

- Schema and migrations in `src/db/` of the store-hub repo
