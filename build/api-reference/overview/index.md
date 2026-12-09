# Verifik API Reference Overview

> Complete REST API overview for Verifik — Hosted SmartEnroll & SmartAccess flows, 240+ standalone verification APIs, SmartBatch & SmartReports orchestration, and Management APIs.
> Canonical docs: https://docs.verifik.co/api-reference/overview/

> **INFO: AI & Machine Discovery**
Read the full documentation map at [`/llms.txt`](https://docs.verifik.co/llms.txt) or connect an agent directly through [Verifik MCP](/ai/mcp) (`https://mcp.verifik.co/mcp`) so it inspects live schemas and credit costs before calling any paid endpoint.

Verifik's REST API can be integrated in **four ways**: **Hosted Flows** run guided KYC or authentication UIs for your end users, **Standalone APIs** check documents, faces, people, companies, vehicles, or watchlists in one server-to-server call, **SmartBatch & SmartReports** chain multi-step checks into async queues and scored PDF dossiers, and **Management APIs** configure projects, webhooks, cost centers, credits, and GDPR erasure from your backend.

All four share a single client token (`Authorization: Bearer

    }
      title="Standalone APIs"
      description="Call 240+ direct country registries plus Document Liveness, iBeta Level 2 Biometrics, and SmartScan OCR directly."
      link="#standalone-apis"
      cta="Explore standalone APIs"
    />

    }
      title="SmartBatch & SmartReports"
      description="Chain catalog steps, run async queues on async.verifik.co, and render scored HTML/PDF compliance dossiers."
      link="#orchestration-and-dossiers"
      cta="Explore batch & reports"
    />

    }
      title="Management, Billing & Privacy"
      description="Configure Projects, Project Flows, Webhooks, Cost Centers, Usage/Credits, and GDPR / Habeas Data erasure."
      link="#management-billing-and-privacy"
      cta="Explore management APIs"
    />

---

## Base URLs, Authentication & Envelope

| Surface | Base URL | Auth Header | Purpose |
| :--- | :--- | :--- | :--- |
| **Primary REST API** | `https://api.verifik.co` | `Authorization: Bearer ` | Hosted flows, standalone lookups, biometrics, OCR, management, credits, and usage |
| **Async Queue Gateway** | `https://async.verifik.co` | `Authorization: Bearer ` | Append `type=queue` on any catalog path to enqueue work and receive HTTP `202` |
| **Smart-Agent & Reports Proxy** | `https://ai.verifik.co` | `Authorization: Bearer ` | Same `/v2/smart-reports/*` and `/v2/smart-batches/*` paths via per-client JWT |
| **MCP Catalog Server** | `https://mcp.verifik.co/mcp` | `Authorization: Bearer ` | Account-scoped schema discovery (`verifik_list_catalog`, `verifik_get_feature`) and tool calls |

Optional cost allocation header: pass `x-cost-center: ` on data requests to split usage by team, country, or business unit ([Cost Centers](/resources/cost-centers)).

Every standard REST response uses a signed JSON wrapper:

```json
{
  "id": "REQ_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "December 9, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

| Status | Meaning | Typical Cause |
| :--- | :--- | :--- |
| `200` | Success | Synchronous check completed or resource returned |
| `202` | Accepted | Async queue (`type=queue`) or multi-row SmartBatch/SmartReport job started |
| `401` | Unauthorized | Missing, expired, or invalid Bearer token |
| `403` | Forbidden | Missing feature permission, policy restriction, or OTP mismatch |
| `404` | Not Found | No record found in the underlying registry or resource ID does not exist |
| `409` | Conflict | Missing required parameter (`MissingParameter`), duplicate email/phone registration, or sync row limit exceeded |
| `429` | Too Many Requests | Rate limit or OTP resend cooldown reached (check `Retry-After`) |
| `504` | Gateway Timeout | Upstream government or external registry timed out |

---

## Hosted Flows (SmartEnroll & SmartAccess) {#hosted-flows}

Hosted flows are the **fastest path for user-facing onboarding and authentication**. Verifik handles document capture UX, camera permissions, liveness anti-spoofing, OCR, OTP/passkey prompts, and localized messaging, then sends your server the verified outcome.

### How It Works

1. **Create Enrollment or Challenge** — Call `POST /v2/app-registrations` with your `project`, `projectFlow`, and user contact (`email` or `phone` + `countryCode`). Verifik returns an enrollment `token` and hosted `link` (120-minute TTL).
2. **Present the Hosted UI** — Redirect the user to `data.link`, open it in a webview/SDK, or use [SmartEnroll: Self Hosted](/smart-enroll-self-hosted) endpoints if you control the frontend UI.
3. **Resume Safely if Interrupted** — Never re-POST `app-registrations` for the same email/phone (`409` duplicate). Call `POST /v2/app-registrations/{id}/resend-link` to mint a fresh 30-minute continuation URL.
4. **Consume Results & Scores** — Receive real-time [Webhooks](/resources/webhooks) or fetch `GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation,informationValidation`.

### Why Hosted Flows Are Recommended

| Advantage | What Verifik Handles for You |
| :--- | :--- |
| **Document + Camera UX** | Auto-capture framing, front/back document guidance, and mobile/desktop fallbacks |
| **Built-in Anti-Fraud** | Document Liveness, iBeta Level 2 face liveness, 1:1 face comparison (`0.85` default threshold), and duplicate detection |
| **Multi-Step Pipelines** | Combine OTP, document OCR, biometrics, government registry lookups, and AML in one Project Flow |
| **Session Continuity** | Resumable enrollment links (`resend-link`) and admin KYC review workflows |
| **Compliance & Retention** | Granular per-media storage (`store`, `ephemeral`, `none`) and automated purge policies |

### Hosted Flow Endpoints

| Endpoint | Method | Purpose |
| :--- | :--- | :--- |
| [`/v2/app-registrations`](/resources/app-registrations/create-an-app-registration) | `POST` | Create an App Registration and mint a hosted SmartEnroll link |
| [`/v2/app-registrations/{id}`](/resources/app-registrations/retrieve-an-app-registration) | `GET` | Retrieve enrollment status and populate `compareFaceVerification` / `documentValidation` scores |
| [`/v2/app-registrations`](/resources/app-registrations/list-all-app-registrations) | `GET` | List and filter enrollments across projects |
| [`/v2/app-registrations/{id}/resend-link`](/resources/app-registrations/resend-an-app-registration-link) | `POST` | Generate a fresh 30-minute continuation URL for incomplete enrollments |
| [`/v2/app-registrations/{id}/sync`](/resources/app-registrations/sync-app-registration-status) | `PUT` | Synchronize enrollment status |
| [`/v3/auth/step-up`](/access/step-up-authentication) | `POST` | Issue an action-bound AAL2 challenge (Passkey/TOTP) with ES256 JWKS proof tokens |

---

## Standalone APIs (Server-to-Server) {#standalone-apis}

Standalone APIs let your backend verify a document image, selfie, person, company, vehicle, or watchlist **in a single synchronous HTTP call** with no Verifik end-user UI.

### When to Use Standalone APIs

| Use Case | Example |
| :--- | :--- |
| **You already capture documents** | Validate submitted ID photos with Document Liveness + Scan Studio before calling a national registry |
| **Server-to-server enrichment** | Look up a citizen ID, company NIT/RUES, vehicle plate/VIN, or driver license during checkout or underwriting |
| **Compliance & AML screening** | Screen customers, vendors, or beneficial owners against OFAC, UN, Interpol, Europol, and country PEP lists |
| **Operations & internal tools** | Power back-office manual review tools, fleet dispatch checks, or CRM enrichment |
| **Cron & monitoring jobs** | Re-check sanctions, driver blocks, vehicle fines, or technical inspections automatically |

### Anti-Fraud, Biometrics, OCR & Communication

| Domain | Primary Endpoints | What They Do |
| :--- | :--- | :--- |
| **Document Liveness** | [`POST /v2/document-liveness`](/resources/create-a-document-liveness) | Detect screen replays, printed copies, portrait substitutions, and digital tampering with optional AI forensic report |
| **Biometrics & Face** | [`POST /v2/face-recognition/liveness`](/biometrics/liveness) [`POST /v2/face-recognition/compare`](/biometrics/compare) [`POST /v2/face-recognition/compare-with-liveness`](/biometrics/compare-with-liveness) [`POST /v2/face-recognition/search`](/biometrics/search) | iBeta Level 2 passive liveness, 1:1 face matching, combined compare+liveness, 1:N face search, and ZK [HumanAuthn](/biometrics/humanauthn) |
| **SmartScan OCR** | [`POST /v3/ocr/scan-studio`](/ocr-engines/scan-studio) [`POST /v2/ocr/scan-gpt`](/ocr-engines/scan-gpt) [`POST /v2/ocr/scan-prompt`](/ocr-engines/scan-prompt) | Structured document field extraction, multi-side ID scanning, and prompt-driven extraction |
| **Communication OTP** | [`POST /v2/communication/email`](/communication/email-otp) [`POST /v2/communication/sms`](/communication/sms) [`POST /v2/communication/whatsapp`](/communication/whatsapp) | Send one-time verification codes via Email, SMS, or WhatsApp (`authentication` / `flow2`) |

### Country & Specialist Verification Catalog (240+ Sources)

Verifik organizes 240+ direct government, transit, judicial, health, and sanctions APIs by product and country:

| Product Area | What It Covers | Browse Endpoints |
| :--- | :--- | :--- |
| **Identity Verification** | National IDs, CE/PPT/PEP resident documents, tax IDs, civil registries, professional licenses, IP & phone enrichment | [Identity Guide](/identity/ekyc-identity-verification-guide) · [Colombia ID](/identity/colombia) |
| **Business Verification (KYB)** | Company registries, DIAN, RUES, VIES VAT, SIRENE, UK Companies House, GLEIF LEI | [KYB Guide](/business-validation/kyb-business-verification-guide) · [RUES v3](/business-validation/rues-complete-v3) |
| **Vehicle Verification** | Registration, plate, VIN, SOAT, technical inspection (CITV/RTO/RTM), fines (SIMIT), captures, recalls | [Vehicle Guide](/vehicle-validation/vehicle-data-verification-guide) |
| **Driver Validation** | Colombia RUNT (Premium/Basic), Chile municipal & block checks, Peru, Ontario, Florida & Kansas | [Driver Guide](/driver-validation) |
| **Background Checks & Watchlists** | Criminal/police records, PACO, INPEC, Procuraduría, 50+ country PEP lists, OFAC, UN, Interpol, Europol, 100+ global sanctions | [Background Checks](/background-check) |
| **Health Verification** | SISA (AR), CRM (BR), RNPI (CL), RETHUS/ADRES/RUAF (CO), Mexico, MINSA (PA), HHS OIG LEIE | [Health Verification](/health) |
| **Voting & Legal Records** | Colombia & India EPIC voter/polling checks, lawyer validity, legal processes, SIGEP, COPNIA | [Voting Records](/voting-records) · [SmartCheck Catalog](/smartcheck) |

---

## Orchestration & Dossiers (SmartBatch & SmartReports) {#orchestration-and-dossiers}

When one lookup is not enough, Verifik lets your backend chain multiple catalog checks together, queue slow registries asynchronously, and output compliance-ready PDF/HTML reports.

| Capability | Primary Endpoints | When to Use It |
| :--- | :--- | :--- |
| **Headless All-in-One Report** | [`POST /v2/smart-reports/run`](/smart-reports/run-a-smart-report) | Execute a preset (`systemKey`) or saved `BatchConfiguration`, compute `verificationScore`, render HTML/PDF, email recipients, and fire webhooks (`sync` for `<= 5` rows, `async` for `> 5`) |
| **Presets & Recipes** | `GET /v2/smart-batch-presets` `POST /v2/batch-configurations` | Inspect required schemas and `estimatedCreditsPerRow` before spending credits ([SmartReports](/smart-reports)) |
| **Async Single-Call Queue** | `https://async.verifik.co/v2/...?type=queue` | Enqueue any slow catalog check (`202 Accepted`) and receive the result via webhook or `GET /v2/smart-batches/{id}` ([Async Queue](/smart-batch/async-queue)) |
| **High-Volume Batches** | `POST /v2/smart-batches` `POST /v2/smart-batches/from-file` | Run up to 20,000 rows asynchronously with chained variables (`{{results.N.*}}`), retries, and per-row cost tracking ([SmartBatch](/smart-batch)) |

---

## Management, Billing & Privacy APIs {#management-billing-and-privacy}

Operate your Verifik workspace programmatically without opening Smart-Agent:

| Resource | Primary Endpoints | Guide |
| :--- | :--- | :--- |
| **Projects & Flows** | `GET/POST /v3/projects` · `PUT /v3/project-flows/{id}` | [Create Project](/resources/projects/projects-create) · [Update Flow](/resources/project-flows/project-flows-update) |
| **Webhooks** | `POST /v2/webhooks` (plus list, retrieve, update, delete) | [Webhooks](/resources/webhooks) · [Create Webhook](/resources/create-a-webhook) |
| **Credits & Account** | `GET /v2/clients/me` · `GET /v2/credits` | [Account Info](/clients/account-information) · [Credits](/resources/list-all-credit-records) |
| **Usage & Cost Centers** | `GET /v2/usage` (JSON/CSV, free, 60 req/min) · `POST /v2/cost-centers` | [Usage API](/resources/usage) · [Cost Centers](/resources/cost-centers) |
| **Team & Access** | Sub-teams, country isolation, role permissions | [Team & Access](/team-and-access/overview-and-roles) |
| **Data Retention & Erasure** | `GET /v2/data-retention/policy` · `PUT /v2/client-settings/data` · `DELETE /v2/app-registrations/{id}/data` · `POST /v2/data-retention/erase` | [Data Retention Overview](/resources/data-retention/data-retention-overview) |

---

## Example: Running KYC / KYB Across Every Mode

| Integration Mode | Endpoints Called | When to Choose It |
| :--- | :--- | :--- |
| **Hosted Onboarding** | `POST /v2/app-registrations` -> user completes UI -> `GET /v2/app-registrations/{id}?populates[]=compareFaceVerification` | A person is onboarding directly on web/mobile and you want Verifik to handle capture, liveness, and retries |
| **Standalone Verification** | `POST /v2/document-liveness` -> `POST /v3/ocr/scan-studio` -> `GET /v2/co/cedula` + `GET /v2/ofac` | Your app already has the document photo or user ID and wants raw JSON responses in real time |
| **Scored Compliance Dossier** | `POST /v2/smart-reports/run` (`systemKey` + `inputs`) | You want chained citizen/company/background checks, an automated `verificationScore`, and a downloadable PDF dossier in one call |
| **Management & Erasure** | `GET /v2/usage?groupBy=country` + `DELETE /v2/app-registrations/{id}/data` | Finance needs cost-center splits and compliance needs GDPR / Habeas Data deletion |

---

## Side-by-Side Comparison

| | Hosted Flows (`SmartEnroll` / `SmartAccess`) | Standalone APIs | `SmartBatch` & `SmartReports` |
| :--- | :--- | :--- | :--- |
| **Integration effort** | Low — create link/session and read webhook | Low–Medium — direct HTTP call per feature | Low–Medium — one preset or batch config |
| **End-user UI** | Yes — hosted UI or self-hosted endpoints | No — server-to-server only | No — server-to-server / portal |
| **Chained multi-source checks** | Yes — configured on Project Flow | Single feature per request | Yes — multi-step chains (`{{results.N.*}}`) + score + PDF |
| **Execution mode** | Async (user-paced + webhook) | Sync (or `202` via `async.verifik.co`) | Sync (`<= 5` rows) or Async (`> 5` / `type=queue`) |
| **Best for** | User onboarding, passkey/OTP login, step-up | Real-time single lookups, document/face anti-spoofing | Due diligence dossiers, bulk vendor/fleet/HR screening |

---

## Can I Use All Four Together? {#hybrid-architecture}

**Yes.** Most production teams combine Verifik's surfaces in one pipeline:

| Stage in Your App | Verifik Surface | Why |
| :--- | :--- | :--- |
| **New user sign-up** | Hosted `SmartEnroll` (`POST /v2/app-registrations`) | High-conversion capture, liveness, and OTP UX without frontend camera maintenance |
| **High-risk actions (payouts, transfers)** | `SmartAccess` Step-Up (`POST /v3/auth/step-up`) | Fail-closed Passkey/TOTP challenge with ES256 JWKS proof tokens |
| **Ops manual document uploads** | Standalone `POST /v2/document-liveness` + `POST /v3/ocr/scan-studio` | Catch screen replays or edited PDFs before analysts spend time reviewing |
| **Duplicate face checks** | Standalone `POST /v2/face-recognition/search` | Check a new selfie against your existing approved face collection (1:N) |
| **Vendor / candidate dossiers** | `POST /v2/smart-reports/run` | Produce a scored, branded PDF dossier combining registry, criminal, and sanctions checks |
| **Nightly compliance & billing** | `async.verifik.co` (`type=queue`) + `GET /v2/usage` | Re-screen records asynchronously and allocate cost by `x-cost-center` |

> **NOTE: Dedicated Auth & Catalog Tools**
Passwordless sign-in, OIDC/JWKS, Passkeys, Magic Links, and Step-Up Authentication keep their dedicated reference under the [Access API](/access). For exploring all 240+ country checks interactively, open [SmartCheck](/smartcheck) or [AI & MCP](/ai/mcp).

---

## Getting Started

    }
      title="Authentication & Tokens"
      description="Obtain your Bearer JWT via email/phone login or create scoped API keys in Smart-Agent."
      link="/authentication/api-key-access-via-email"
      cta="Get your token"
    />

    }
      title="Browse SmartCheck Catalog"
      description="Filter 51 countries and 240+ documented endpoints for identity, KYB, vehicles, and AML."
      link="/smartcheck"
      cta="Explore SmartCheck"
    />

    }
      title="Configure Webhooks"
      description="Receive HMAC-signed real-time events for SmartEnroll, SmartBatch, and SmartAccess."
      link="/resources/webhooks"
      cta="Set up webhooks"
    />

    }
      title="Connect AI & MCP"
      description="Let Cursor, Claude, or VS Code discover schemas and credit costs safely with MCP."
      link="/ai/mcp"
      cta="Connect MCP"
    />
