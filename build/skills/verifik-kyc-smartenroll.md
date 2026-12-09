---
name: verifik-kyc-smartenroll
description: Integrate Verifik SmartEnroll hosted & self-hosted KYC onboarding, resumable App Registrations, webhooks, and GDPR/Habeas Data retention.
docs: https://docs.verifik.co/smartenroll.md
---

# Verifik KYC & SmartEnroll Skill

Use this skill when building user onboarding with document capture, OCR, Document Liveness, iBeta Level 2 face biometrics, national registry validation, and webhook-driven review.

## Key Endpoints (`https://api.verifik.co`)

| Operation | Method & Path | Notes |
| :--- | :--- | :--- |
| Create App Registration | `POST /v2/app-registrations` | Body: `{ project, projectFlow, email | phone + countryCode, fullName, language }`. Returns hosted `link` (120m TTL) & `token`. |
| Resume Incomplete Flow | `POST /v2/app-registrations/{id}/resend-link` | Mints a fresh 30m continuation URL. **Never re-POST** `/v2/app-registrations` for the same email/phone (`409`). |
| Retrieve Enrollment + Scores | `GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation,informationValidation` | Fetch full verification results and scores. |
| List Enrollments | `GET /v2/app-registrations` | Filter enrollments by project, status, or date. |
| Sync Enrollment State | `PUT /v2/app-registrations/{id}/sync` | Force state sync across sub-validations. |
| Create Webhook | `POST /v2/webhooks` | Subscribe to real-time KYC completion and status events. |
| Erase Registration PII | `DELETE /v2/app-registrations/{id}/data` | GDPR / Habeas Data right-to-erasure purge. |

## Implementation Rules

1. Always create enrollments from your backend with `Authorization: Bearer $VERIFIK_TOKEN`.
2. Store `data._id` in your database immediately so you can call `resend-link` if the user drops off.
3. Verify webhook payloads asynchronously and treat `GET /v2/app-registrations/{id}` as the source of truth for onboarding state transitions.
4. Configure media retention (`store`, `ephemeral`, `none`) in your Project Flow or via `GET /v2/data-retention/policy`.

## Reference Docs (Markdown Mirrors)

- SmartEnroll Projects Console: `https://ai.verifik.co/smart-enroll/projects`
- Webhooks Console: `https://ai.verifik.co/smart-monitor/webhooks`
- Data Retention Settings: `https://ai.verifik.co/settings/data-retention`
- SmartEnroll Guide: `https://docs.verifik.co/smartenroll.md`
- SmartEnroll API Companion: `https://docs.verifik.co/smartenroll/api-companion.md`
- Create App Registration: `https://docs.verifik.co/resources/app-registrations/create-an-app-registration.md`
- Resend Link: `https://docs.verifik.co/resources/app-registrations/resend-an-app-registration-link.md`
- SmartEnroll Webhooks: `https://docs.verifik.co/resources/smart-enroll-kyc-webhooks.md`
- Data Retention Overview: `https://docs.verifik.co/resources/data-retention/data-retention-overview.md`
