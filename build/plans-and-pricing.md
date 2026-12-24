# Plans & Pricing

> Verifik's unified global subscription plans (Pay-as-you-go, SmartBasic, SmartPlus, SmartBusiness, SmartEnterprise) covering SmartCheck, SmartEnroll + HumanID, SmartAccess, SmartFleet, SmartScan, and Document Liveness.
> Canonical docs: https://docs.verifik.co/plans-and-pricing/

Verifik uses a **Unified Global Subscription** model: a single workspace plan unlocks tiered per-call discounts across **every Verifik product** — eliminating separate legacy plans for SmartCheck, SmartEnroll, SmartAccess, and SmartFleet.

---

## Unified Global Subscription Tiers

| Plan | Monthly | Yearly *(2 months free)* | Included Product Coverage | Best For |
| --- | ---: | ---: | --- | --- |
| **Pay-as-you-go** | **$0 / mo** | — | All APIs at list price (minimum credit top-up: `$10`) | Prototyping, low-volume teams, and testing |
| **SmartBasic** | **$129 / mo** | **$1,290 / yr** | SmartCheck, SmartEnroll + HumanID, SmartAccess, SmartFleet, SmartScan, Document Liveness | Growing apps and early-stage KYC/KYB |
| **SmartPlus** | **$299 / mo** | **$2,990 / yr** | All products with deeper per-call discounts & priority support | Scaling fintech, mobility, and marketplace platforms |
| **SmartBusiness** | **$649 / mo** | **$6,490 / yr** | All products with high-volume unit discounts & dedicated account support | High-throughput enterprise verification teams |
| **SmartEnterprise** | **$1,300 / mo** | **$13,000 / yr** | Maximum per-call discounts (e.g. `$0.04` per document on Document Liveness), custom SLAs & enterprise compliance | Regulated financial institutions and global fleets |

> **INFO: One Plan Across the Entire Platform**
Upgrading your unified subscription automatically lowers your per-call unit rates across:
- **SmartCheck** — 240+ documented identity, business (KYB), vehicle/transit, and background screening endpoints across 51 countries
- **SmartEnroll + HumanID** — Hosted and self-hosted KYC/KYB onboarding with unified zero-knowledge HumanID credentials
- **SmartAccess** — Passwordless authentication, passkeys, magic links, MFA, and OIDC sessions. The first **50,000 people per month are free on every plan** ([SmartAccess pricing](#smartaccess-pricing))
- **SmartFleet** — Continuous vehicle and driver fleet monitoring rules and alerts
- **SmartScan (Scan Agent & Scan Prompt)** — AI document OCR and validation history
- **Document Liveness** — 4-pipeline document anti-spoofing (`$0.24` Pay-as-you-go down to `$0.04` per document on SmartEnterprise; optional AI Forensic Report included at `$0` extra)

---

## Example Unit Pricing: Document Liveness

| Plan | Price / Document | 1 Pipeline | 2 Pipelines | 3 Pipelines | All 4 Pipelines |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pay-as-you-go** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

Official-registry data checks in SmartCheck start at **$0.05** per call (median list price **$0.30**). Some specialized third-party registries keep fixed rates across tiers; always inspect live per-endpoint pricing for your workspace before running bulk jobs.

---

## SmartAccess Pricing {#smartaccess-pricing}

**The first 50,000 people who sign in each month are free on every plan, including Pay-as-you-go.** Passkey and magic link sign-ins have no per-sign-in fee. Email, SMS and WhatsApp codes are paid from your credits. Add **HumanID** when you need proof that a real, verified person is signing in, and pay per active user or per check.

| Plan | Free people / month | Each person above 50,000 | HumanID per active user / month | HumanID per check | HumanID discount |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pay-as-you-go** | 50,000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50,000 | `$0.015` (25% off) | `$0.19` | `$0.095` | 5% off |
| **SmartPlus** | 50,000 | `$0.012` (40% off) | `$0.17` | `$0.085` | 15% off |
| **SmartBusiness** | 50,000 | `$0.009` (55% off) | `$0.15` | `$0.075` | 25% off |
| **SmartEnterprise** | 50,000 | `$0.005` (75% off) | `$0.14` | `$0.07` | 30% off |

- **Per active user (recommended):** one charge per person per calendar month, with unlimited HumanID sign-ins that month.
- **Per check:** one charge for each successful HumanID sign-in.

An active user always costs the same as two checks, so **per active user is cheaper from the third sign-in of the month, on every plan**.

> **TIP: Example**
1,000 people who each sign in with HumanID 8 times a month cost **$200** per active user or **$800** per check on Pay-as-you-go. On SmartBusiness the same month costs **$150** per active user.

Each paid plan's monthly fee also comes back as credits that you can spend on any Verifik product. See [SmartAccess pricing in detail](/smartaccess#pricing) for what counts as a person, the `humanIdBilling` project setting and the billing rules.

---

## Checking Your Active Plan & Live Endpoint Prices

### Via REST API
- **List unified subscription plans**: `GET https://api.verifik.co/v2/subscription-plans`
- **Inspect your active plan**: `GET https://api.verifik.co/v2/client-subscription-plans/current`
- **Inspect per-call cost on eligible API calls**: Pass `?includeCost=true` to receive exact credits billed in the response metadata.

### Via Verifik MCP (Free Discovery)
AI agents connected to `https://mcp.verifik.co/mcp` can inspect your exact tier and endpoint prices at **$0 cost**:
- `verifik_account_status` — Returns active subscription tier, credit balance, and sandbox mode.
- `verifik_list_subscription_plans` / `verifik_get_my_subscription` — Lists unified tiers and your active subscription discounts.
- `verifik_get_feature` — Returns the exact credit price for any catalog endpoint under your current tier.

---

## Billing Rules & Cost Controls

- **Sandbox Mode (`$0.00`)**: Test integrations without deducting credits when your account or token runs in Sandbox Mode.
- **No charge on unexecuted checks**: Pre-flight validation rejections (`400`, `409`, `413`, `422`) and upstream unavailability (`503`) return credits automatically. See [Billing Policy](/legal/billing-policy) for full terms.
- **Cost Centers & Sub-Team Budgets**: Cap spend per department or integration in [Smart-Agent Cost Centers](https://ai.verifik.co/settings/cost-centers).
- **Live Pricing Page**: View current commercial rates at [verifik.co/en/pricing](https://verifik.co/en/pricing/).

## Related Resources

- [Billing Policy](/legal/billing-policy) — Detailed credit, dynamic-query, and refund rules
- [Document Liveness Pricing & Reliability](/resources/document-liveness/capture-pricing-and-reliability)
- [AI & MCP Setup](/ai/mcp) — Free account and price discovery for AI agents
