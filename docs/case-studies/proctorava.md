# Case Study: PROCTORAVA

**Category:** LMS · Proctored Assessments · Credentials  
**Repo:** [Proctorava](https://github.com/DevJel/Proctorava)  
**Live:** https://proctorava.pages.dev  
**Stack:** Cloudflare Pages, Workers, D1, SES (API path)

---

## Context

Schools, companies, and independent publishers need assessments and credentials without PROCTORAVA losing control of its first-party catalog.

## Problem

- Mix of guest practice and official, certificate-eligible assessments.
- Multi-organization marketplace while retaining ownership of core tests.
- Auth must support learner, educator/org, and Super Admin roles without storing passwords in the browser story (email OTP design).

## Solution

1. **Twelve first-party assessments** — catalog owned and controlled by PROCTORAVA.
2. **Guest practice** — unproctored, no email required; results stay in the browser; not certificate-eligible.
3. **Official path** — separate proctored workflow for organization/employer assessments.
4. **Marketplace model** — verified organizations manage their own courses after verification.
5. **Auth architecture** — Worker + D1 sessions; passwordless email OTP for learner / org / Super Admin (production Worker/D1/SES provisioning is a release gate).

## Outcomes

- Public assessment experience on Cloudflare Pages.
- Clear product split between practice and official credentials.
- Documented LMS architecture, security, and agent handoff.

## Boundaries

- Production authentication is not claimed live until Worker, D1, SES, secrets, and e2e tests pass.
- Payments remain a separate integration.

## Links

- `docs/lms-architecture.md`, `docs/authentication-architecture.md` in the Proctorava repo
