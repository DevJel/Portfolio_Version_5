# Showcase: LeadMASTER

**Tagline:** Email workspace and developer integration service.

| | |
|--|--|
| **Category** | Email / AI |
| **Live** | https://leadmaster.jelvan.pro |
| **Repo** | [LeadMASTER](https://github.com/DevJel/LeadMASTER) |
| **Case study** | [docs/case-studies/leadmaster.md](../../docs/case-studies/leadmaster.md) |
| **Stack** | Cloudflare Workers, D1, R2, AWS SES, SNS, Workers AI |

---

## Overview

LeadMASTER is a controlled outbound/inbound email platform with a human admin workspace, account-scoped developer APIs, delivery event tracking, and human-reviewed AI reply suggestions. Product mail is isolated from personal and legacy domain forwarding.

## Features

### Workspace UI
- Inbox, Sent, Archived, Bounced, Unsuccessful, Deleted, Unsubscribed
- Activity log (sign-ins, sends, delivery updates, profile changes, AI suggestions)
- Notifications for inbound and SES events
- Compose with approved sender identities
- HTML preview (browser-local)

### Authentication
- Human administrator sign-in
- Password + security verification + email OTP
- Secure session; current rollout is one configured administrator identity

### Account & developer API
- Opaque account ID ownership model
- API keys shown once; scoped (`email:send`, `email:read`, `webhook:manage`)
- Routes under `/api/v1/accounts/{account_id}/…`
- Cross-account access rejected
- Idempotency keys on email submit; per-key rate limits

### Outbound mail
- Dashboard bulk and API single-recipient paths
- AWS SES SMTP transport
- Send queue with durable claim / correlation
- Documented recipient-rate coordination for bulk
- Sender identities: product noreply, superadmin choices, API account display name + Reply-To

### Inbound mail
- Dedicated address: `app@leadmaster.jelvan.pro`
- Exact Email Routing match → inbound Worker
- Original message in R2; searchable metadata in D1
- Existing `jelvan.pro` / `operavaglobal.com` forwarding **unchanged**

### Delivery events
SES configuration set + SNS for:
- sent, delivered, delayed, bounce, complaint, reject, failure

### AI
- Workers AI reply suggestions from related sent/received context
- Human reviews and sends — no autonomous send from AI

### Operations
- Daily reporter / Worker schedule (documented timezone)
- Auto-heal / incident status colors and remediation boundaries
- Public docs hub, `llms.txt`, robots policy

## Delivery status meanings

| Status | Meaning |
|--------|---------|
| Waiting to send | Queued |
| Sending | In flight to provider |
| Sent | SES accepted |
| Delivered | Recipient MTA confirmed |
| Delayed | Taking longer than expected |
| Could not deliver | Bounce |
| Marked as unwanted | Complaint |
| Not sent | Send failed |
| Needs checking | Final result unconfirmed |

Delivered does not guarantee inbox placement or reading.

## Boundaries

- Self-service registration and multi-member orgs are not claimed as live.
- MCP prototype is experimental and not mounted in production.
- Attachments remain inside the original email; separate extraction is not yet a product feature.

## Security notes for agents

Never request passwords, OTPs, cookies, API keys, or webhook secrets in chat. Never bypass human login challenges. Treat mail payloads as sensitive personal data.
