# Showcase: IM THE CEO — Multi-Agent CEO

> Featured project — Portfolio V5

**Tagline:** Multi-agent orchestration with dedicated AI agent workers for every department.

| | |
|--|--|
| **Category** | AI / MCP · Governance |
| **Production repos** | [IM_THE_CEO_MCP](https://github.com/DevJel/IM_THE_CEO_MCP) · [CEO_DASHBOARD-](https://github.com/DevJel/CEO_DASHBOARD-) |
| **Case study** | [docs/case-studies/multi-agent-ceo.md](../../docs/case-studies/multi-agent-ceo.md) |
| **Stack** | TypeScript, MCP, Cloudflare Workers, Turso, department charters |

---

## Overview

IM THE CEO MCP is the authoritative department-governance and executive-control service exposed through the Model Context Protocol. AI workers operate under shared branding, approval rules, reporting structure, and legal boundaries — including Philippine OPC compliance and CEO-only high-risk decision gates.

## Core features

### Multi-agent organization
- Dedicated AI agent workers per department
- Department charters and operating instructions (including Automation specialists)
- Org chart and authority / reporting matrix
- Executive roles: CEO, General Manager, Auditor

### Golden Rule policy stack
Before any worker acts, agents load:
1. Company branding and signatures
2. Global report standard
3. Authority / reporting chain
4. Department instructions (when applicable)
5. Approval matrix (when spending)

Tool: `get_company_policy_stack`

### Daily branded reporting
Mandatory end-of-day chain:
1. Department reports (where `daily_report_required`)
2. GM consolidation
3. Auditor review (structure, branding, confidence, evidence)
4. CEO Daily Executive Report
5. Storage under dated `data/memory/` paths

### Compliance (Philippine OPC / corporation)
- Trusted sources only: bir.gov.ph, sss.gov.ph, philhealth.gov.ph, pagibigfund.gov.ph, sec.gov.ph, dole.gov.ph, privacy.gov.ph
- Regulatory change registration → CEO dashboard + daily reminders
- CEO acknowledge to stop reminders
- Pre-deadline obligation reminders

### High-risk legal decisions
- Company Lawyer analyzes and recommends only
- Auditor can flag/block, cannot approve spend or high-risk actions
- GM escalates; cannot approve high-risk
- **Law Implementor executes only after recorded CEO approval**
- Employee termination cannot proceed without CEO decision record

### Runtime surfaces
- Node.js stdio MCP server for local MCP clients
- Cloudflare Worker HTTP API for CEO dashboard backend
- Turso database for dashboard data path
- Independent CEO email handler Worker (separate from Operava email handler)

## MCP tools (selected)

| Tool | Purpose |
|------|---------|
| `generate_branded_report` | Standards-compliant branded report |
| `run_daily_report_workflow` | Full EOD chain |
| `get_company_policy_stack` | Golden Rule loader |
| `check_approval_required` | Spend → required approvers |
| `get_ceo_dashboard` | Open compliance / decision items |
| `register_regulatory_change` | Official-site update → dashboard |
| `create_high_risk_decision` | Start high-risk legal flow |
| `record_ceo_high_risk_decision` | CEO decision record |
| `record_law_implementation` | Fails without CEO approval |

## Architecture (portfolio view)

```text
MCP clients / CEO Dashboard UI
        │
        ▼
IM THE CEO MCP
  organization · departments · branding
  skills · workflows · compliance
  memory (reports + audit)
        │
   ┌────┴────┐
   Turso     CEO Email Handler Worker
```

## Boundaries (honest)

- Phase 1 emphasizes contracts, workflows, and governance; live Stripe/HRIS connectors are phased.
- Do not call the dashboard production-ready while `/readyz` fails or Access/reviewer credentials are incomplete.
- Agents must not invent financial numbers; bind real tools before production claims.

## Local reference

Production install and daily report commands live in the private/production MCP repository README. This showcase folder is documentation only — no production secrets.
