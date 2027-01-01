# 지원되는 이벤트

> Verifik 연동을 위한 웹훅 수명 주기 타임라인, 대화형 이벤트 탐색기 및 HTTP 페이로드 레퍼런스.

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/supported-events/
### 개요

이 페이지는 Verifik이 발행하는 **웹훅 이벤트**를 정리합니다. ProjectFlow 기반 이벤트의 경우 수신 서버는 **`${projectFlow.type}_${suffix}`** 형식의 **`type`**을 받습니다(Smart Enroll에서는 일반적으로 `onboarding_email_validation_created`).

> **INFO: HTTP 요청 본문**

모든 코어 플랫폼 전달은 웹훅 URL로 전송되는 JSON 형식의 HTTP **POST**입니다:

```json
{
  "type": "onboarding_email_validation_created",
  "object": { }
}
```

- **`type`** — 전체 문자열: 플로우 범위 이벤트는 **`${projectFlow.type}_${suffix}`**, 독립 제품 이벤트는 정확한 제품 이벤트 이름(`document_liveness_completed`, `document_liveness_failed`, `fleet_alert_*`, `smart_batch_*`).
- **`object`** — 주요 엔티티 스냅샷. **OTP 값은 전송 전에 제거됩니다.**
- **헤더** — 모든 요청에 `X-Verifik-Event`, `X-Verifik-Event-Id`, `X-Verifik-Timestamp`, `X-Verifik-Attempt` 및(서명 시크릿이 있는 경우) `X-Verifik-Signature`가 포함됩니다.

플로우에 웹훅이 없거나 비활성 상태이거나 `events` 필터에서 제외된 이벤트는 큐에 등록되지 않습니다.

> **TIP: 빠른 규칙**

플로우 범위 이벤트는 항상 `projectFlow.type` 접두사(예: `onboarding_…`, `login_…`)가 붙습니다. 코드에서는 전체 `type`을 기준으로 분기하세요.

### 일반적인 온보딩 타임라인

순서는 프로젝트 구성에 따라 달라질 수 있습니다. 아래 다이어그램은 **일반적인 정상 경로**와 주요 이벤트를 나타냅니다.

```mermaid
flowchart TD
    insert["사용자가 가입 시작"] -->|"app_registration_created"| syncForm["sync: signUpForm"]
    syncForm -->|"app_registration_sync_sign_up_form"| emailPhone["이메일 + 전화 OTP"]
    emailPhone -->|"email_validation_* / phone_validation_*"| syncMore["sync: instructions / document / liveness"]
    syncMore -->|"app_registration_sync_*"| doc["문서 검증"]
    doc -->|"document_liveness_failed"| dlFail["409 문서 라이브니스 실패"]
    doc -->|"document_validation_created"| lookup["출처 조회"]
    lookup -->|"document_validation_source_lookup"| live["라이브니스 / 생체 인증"]
    live -->|"biometric_validation_validated"| face["얼굴 비교(선택)"]
    face -->|"face_verification_compare"| endSync["sync: end"]
    endSync -->|"app_registration_completed"| done["COMPLETED"]
    endSync -->|"app_registration_needs_manual_verification"| manual["수동 검토"]
    manual -->|"document_validation_manual_verification_required"| resolve["해결 + 종료 동기화"]
    resolve -->|"app_registration_completed"| done
    skipPath["skipKYC 허용"] -->|"app_registration_completed_without_kyc"| done
```

> **WARNING: 수동 검증 vs. 완료**

등록 또는 문서가 **`NEEDS_MANUAL_VERIFICATION`** 상태이면 `step: "end"` **`sync`** 호출 시 **`app_registration_completed`** 대신 **`app_registration_needs_manual_verification`**이 발송될 수 있으며, 차단 해제 후 완료 이벤트가 이어서 도착합니다.

---

### 대화형 이벤트 카탈로그 (모든 파이프라인)

**코어 플랫폼 (`/v2/webhooks`)**, **SmartAccess 인증 (`/v3/auth/webhooks`)**, **Reports B2C (`/v3/reports-b2c/webhooks`)** 전반의 모든 Verifik 웹훅 이벤트를 이름, 접미사, 설명 또는 페이로드 필드 경로로 검색하고 필터링하세요. 행을 클릭하면 이벤트 검사기가 열리거나 전용 레퍼런스 페이지로 이동할 수 있습니다.

| 이벤트 유형 | 발생 시점 | 레퍼런스 (.md) |
| --- | --- | --- |
| `onboarding_app_registration_created` | Fired immediately when a new SmartEnroll onboarding session (`AppRegistration`) is created for an end user. | [onboarding_app_registration_created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-created.md) |
| `onboarding_app_registration_sync_sign_up_form` | Fired when the enrollee submits the SmartEnroll sign-up form via `sync` while registration status remains `ONGOING`. | [onboarding_app_registration_sync_sign_up_form](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-sync-sign-up-form.md) |
| `onboarding_app_registration_sync_instructions` | Fired when the enrollee progresses past the document/biometric capture instructions step via `sync`. | [onboarding_app_registration_sync_instructions](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-sync-instructions.md) |
| `onboarding_app_registration_sync_document` | Fired when the document capture step is synced on an `ONGOING` SmartEnroll registration. | [onboarding_app_registration_sync_document](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-sync-document.md) |
| `onboarding_app_registration_sync_liveness` | Fired when the biometric liveness step is synced on an `ONGOING` SmartEnroll registration. | [onboarding_app_registration_sync_liveness](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-sync-liveness.md) |
| `onboarding_app_registration_completed` | Terminal success event emitted when SmartEnroll completeness checks pass (via `sync` `end` or staff `adminOverride`) and status becomes `COMPLETED`. | [onboarding_app_registration_completed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-completed.md) |
| `onboarding_app_registration_needs_manual_verification` | Fired when `sync` `end` evaluates completeness and finds unresolved blockers (such as manual document or name review), holding status at `NEEDS_MANUAL_VERIFICATION`. | [onboarding_app_registration_needs_manual_verification](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-needs-manual-verification.md) |
| `onboarding_app_registration_completed_without_kyc` | Terminal event fired when the enrollee uses the `skipKYC` path on a ProjectFlow that explicitly permits skipping KYC verification. | [onboarding_app_registration_completed_without_kyc](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-completed-without-kyc.md) |
| `onboarding_app_registration_failed` | Terminal failure event emitted when SmartEnroll reaches `FAILED` via `sync` `end` completeness evaluation or staff `adminOverride` rejection. | [onboarding_app_registration_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-failed.md) |
| `onboarding_app_registration_person_already_set` | Fired when a biometric or liveness step attempts to attach a `Person` to an `AppRegistration` that already has a linked `Person`. | [onboarding_app_registration_person_already_set](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-person-already-set.md) |
| `onboarding_verification_session_updated` | Fired whenever the unified verification session attached to a SmartEnroll ProjectFlow transitions state or updates step completion metadata. | [onboarding_verification_session_updated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-verification-session-updated.md) |
| `onboarding_email_validation_created` | Fired when Verifik creates an `EmailValidation` record and dispatches the initial verification OTP email. | [onboarding_email_validation_created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-created.md) |
| `onboarding_email_validation_resend` | Fired when the enrollee requests a resend of the email OTP while the previous pending validation is still valid. | [onboarding_email_validation_resend](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-resend.md) |
| `onboarding_email_validation_validated` | Fired when the enrollee submits the correct email OTP (or valid demo OTP on demo projects) and email ownership is confirmed. | [onboarding_email_validation_validated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-validated.md) |
| `onboarding_email_validation_otp_incorect` | Fired when an enrollee submits an incorrect email OTP code. Note the exact single-`r` API spelling: `incorect`. | [onboarding_email_validation_otp_incorect](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-otp-incorect.md) |
| `onboarding_email_validation_failed` | Fired when an `EmailValidation` transitions to `failed` (for example after exceeding max OTP attempts or email delivery rejection). | [onboarding_email_validation_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-failed.md) |
| `onboarding_email_validation_expired` | Fired when an email OTP validation session expires (~10 minutes) before the user enters the correct code. | [onboarding_email_validation_expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-expired.md) |
| `onboarding_phone_validation_created` | Fired when Verifik creates a `PhoneValidation` session and sends the initial OTP via SMS or WhatsApp. | [onboarding_phone_validation_created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-created.md) |
| `onboarding_phone_validation_resend` | Fired when a phone OTP is resent via SMS or WhatsApp for the same pending `PhoneValidation` session. | [onboarding_phone_validation_resend](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-resend.md) |
| `onboarding_phone_validation_validated` | Fired when the enrollee submits the correct SMS or WhatsApp OTP code and phone ownership is confirmed. | [onboarding_phone_validation_validated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-validated.md) |
| `onboarding_phone_validation_otp_incorect` | Fired when an enrollee enters a wrong SMS/WhatsApp OTP code. Matches exact single-`r` API spelling (`incorect`). | [onboarding_phone_validation_otp_incorect](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-otp-incorect.md) |
| `onboarding_phone_validation_failed` | Fired when a `PhoneValidation` moves to `failed` due to max OTP failures or undeliverable carrier/WhatsApp status. | [onboarding_phone_validation_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-failed.md) |
| `onboarding_phone_validation_expired` | Fired when a phone OTP session expires before the enrollee enters the valid code. | [onboarding_phone_validation_expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-expired.md) |
| `onboarding_document_liveness_failed` | Fired when SmartEnroll Step 2 Document Liveness detects a spoofed ID (screen replay, printed copy, portrait swap, or digital forgery) BEFORE returning HTTP 409. | [onboarding_document_liveness_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-liveness-failed.md) |
| `onboarding_document_validation_created` | Fired when a new SmartEnroll document validation starts after capture (and includes the populated `documentLiveness` summary when Step 2 liveness passed). | [onboarding_document_validation_created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-validation-created.md) |
| `onboarding_document_validation_source_lookup` | Fired when Verifik finishes cross-checking the extracted document identity against the official source. | [onboarding_document_validation_source_lookup](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-validation-source-lookup.md) |
| `onboarding_document_validation_data_source_error` | Fired when the official source returns invalid/empty data, unsupported document metadata, or a name mismatch during document validation. | [onboarding_document_validation_data_source_error](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-validation-data-source-error.md) |
| `onboarding_document_validation_manual_name_reviewed` | Fired when a staff operator resolves a manual name-comparison review via `PUT /v2/document-validations/:id/manual-name-review`. | [onboarding_document_validation_manual_name_reviewed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-validation-manual-name-reviewed.md) |
| `onboarding_document_validation_manual_verification_required` | Fired when a document validation is flagged for manual compliance review, blocking automatic `COMPLETED` status on the parent registration. | [onboarding_document_validation_manual_verification_required](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-validation-manual-verification-required.md) |
| `document_liveness_completed` | Product-level event (no flow prefix) emitted when standalone `POST /v2/document-liveness` or a SmartScan re-run confirms the document is genuine (`isLive: true`). | [document_liveness_completed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/document-liveness-completed.md) |
| `document_liveness_failed` | Product-level event (no flow prefix) emitted when standalone `POST /v2/document-liveness` or a SmartScan re-run detects a spoofed or manipulated ID (`isLive: false`). | [document_liveness_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/document-liveness-failed.md) |
| `onboarding_biometric_validation_new` | Fired when a new `BiometricValidation` record is created with status `new` (part of the dynamic `biometric_validation_{status}` pattern). | [onboarding_biometric_validation_new](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometric-validation-new.md) |
| `onboarding_biometric_validation_validated` | Fired when the enrollee's passive face liveness check succeeds and meets the project's minimum liveness score threshold. | [onboarding_biometric_validation_validated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometric-validation-validated.md) |
| `onboarding_biometric_validation_failed` | Fired when a `BiometricValidation` transitions to `failed` (dynamic `biometric_validation_{status}` event). | [onboarding_biometric_validation_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometric-validation-failed.md) |
| `onboarding_biometric_validation_created_person` | Fired when a biometric validation enrolls the user's face into a Verifik `Collection` and creates a new `Person` record. | [onboarding_biometric_validation_created_person](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometric-validation-created-person.md) |
| `onboarding_biometric_validation_liveness_failed` | Fired when passive face liveness explicitly rejects the selfie capture as a suspected spoof or non-live presentation. | [onboarding_biometric_validation_liveness_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometric-validation-liveness-failed.md) |
| `onboarding_biometrics_liveness_score_not_acceptable` | Fired when the computed face liveness score falls below the `ProjectFlow` minimum threshold (`livenessMinScore`). | [onboarding_biometrics_liveness_score_not_acceptable](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometrics-liveness-score-not-acceptable.md) |
| `onboarding_face_verification_compare` | Fired when 1:1 facial comparison between the live selfie and the ID document portrait finishes, including `compareResult`. | [onboarding_face_verification_compare](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-face-verification-compare.md) |
| `onboarding_information_validation_background_check` | Fired when automated background, sanctions, or criminal screening checks attached to an onboarding flow complete. | [onboarding_information_validation_background_check](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-information-validation-background-check.md) |
| `onboarding_information_validation_updated` | Fired when normalized identity information is synced or updated on an `InformationValidation` record from document-driven flows. | [onboarding_information_validation_updated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-information-validation-updated.md) |
| `fleet_alert_soat_expiring` | Fired when a monitored vehicle's mandatory SOAT insurance enters the configured expiration warning window. | [fleet_alert_soat_expiring](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-soat-expiring.md) |
| `fleet_alert_soat_expired` | Fired when a monitored vehicle's SOAT policy is past its expiration date. | [fleet_alert_soat_expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-soat-expired.md) |
| `fleet_alert_rtm_expiring` | Fired when a vehicle's technical-mechanical inspection (RTM) enters the configured warning window. | [fleet_alert_rtm_expiring](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-rtm-expiring.md) |
| `fleet_alert_rtm_expired` | Fired when a monitored vehicle's technical-mechanical inspection (RTM) is past expiry. | [fleet_alert_rtm_expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-rtm-expired.md) |
| `fleet_alert_new_comparendo` | Fired when a new traffic fine / comparendo is detected for a monitored plate or driver. | [fleet_alert_new_comparendo](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-new-comparendo.md) |
| `fleet_alert_fine_amount_changed` | Fired when the balance or penalty amount on an existing traffic ticket changes (e.g. accrued interest or partial settlement). | [fleet_alert_fine_amount_changed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-fine-amount-changed.md) |
| `fleet_alert_ownership_changed` | Fired when the official vehicle registry reports a change in registered ownership for a monitored asset. | [fleet_alert_ownership_changed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-ownership-changed.md) |
| `fleet_alert_new_claim` | Fired when a new vehicle accident or insurance claim record appears for a monitored plate. | [fleet_alert_new_claim](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-new-claim.md) |
| `fleet_alert_license_expiring` | 모니터링 중인 운전자의 면허가 설정된 만료 경고 기간에 들어가면 발생합니다. | [fleet_alert_license_expiring](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-license-expiring.md) |
| `fleet_alert_license_expired` | 모니터링 중인 운전자의 면허가 만료되었거나 상태가 더 이상 유효하지 않으면 발생합니다. | [fleet_alert_license_expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-license-expired.md) |
| `fleet_alert_new_driver_fine` | 모니터링 중인 운전자의 문서에 새 교통 과태료가 나타나면 발생합니다. 첫 조회에서 발견된 과태료는 해당되지 않습니다. | [fleet_alert_new_driver_fine](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-new-driver-fine.md) |
| `fleet_alert_driver_fine_amount_changed` | 모니터링 중인 운전자의 기존 과태료 금액이 오르거나 내리면 발생합니다. | [fleet_alert_driver_fine_amount_changed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-driver-fine-amount-changed.md) |
| `fleet_alert_check_failed` | Fired when a scheduled SmartFleet official-source check could not complete after automated retries. | [fleet_alert_check_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-check-failed.md) |
| `fleet_alert_custom` | Fired when a custom or unclassified SmartFleet watch rule condition evaluates to true. | [fleet_alert_custom](https://docs.verifik.co/verifik-ko/resources/webhooks/events/fleet-alert-custom.md) |
| `smart_batch_report_generated` | Fired when a SmartReport PDF finishes rendering (`status: "generated"`), providing download paths and optional `verificationScore`. | [smart_batch_report_generated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/smart-batch-report-generated.md) |
| `smart_batch_report_generation_failed` | Fired when SmartReport PDF rendering aborts (`status: "failed"`), including the failure reason in `object.error`. | [smart_batch_report_generation_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/smart-batch-report-generation-failed.md) |
| `smart_batch_report_sent` | Fired when email delivery of a generated SmartReport PDF succeeds (`status: "sent"`). | [smart_batch_report_sent](https://docs.verifik.co/verifik-ko/resources/webhooks/events/smart-batch-report-sent.md) |
| `smart_batch_report_delivery_failed` | Fired when email delivery of a SmartReport PDF fails or bounces (`status: "failed"`). | [smart_batch_report_delivery_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/smart-batch-report-delivery-failed.md) |
| `smart_batch_batch_completed` | Fired once when all rows in a `SmartBatch` reach a terminal state (`completed` or `failed`), including aggregate row stats and credits spent. | [smart_batch_batch_completed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/smart-batch-batch-completed.md) |
| `smart_batch_row_completed` | Fired in row-by-row batch mode when an individual row reaches a terminal state (`completed`, `failed`, or `partial`). | [smart_batch_row_completed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/smart-batch-row-completed.md) |
| `order.created` | Fired when a new Reports B2C report order is created via storefront checkout or reseller API. | [order.created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-created.md) |
| `order.paid` | Fired when payment (or prepaid pack credit redemption) succeeds for a Reports B2C order. | [order.paid](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-paid.md) |
| `order.running` | Fired when Verifik begins querying official sources for the modules included in a paid Reports B2C order. | [order.running](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-running.md) |
| `order.completed` | Terminal success event emitted when all report modules in a Reports B2C order finish cleanly. | [order.completed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-completed.md) |
| `order.partial` | Fired when a report finishes with most modules succeeded but one or more secondary official sources were temporarily unavailable. | [order.partial](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-partial.md) |
| `order.updated` | Fired when an existing Reports B2C order's metadata, refreshed module data, or delivery state is updated. | [order.updated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-updated.md) |
| `order.failed` | Terminal failure event emitted when report generation fails across required official sources. | [order.failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-failed.md) |
| `order.refunded` | Terminal event emitted when a Reports B2C order payment is refunded or its redeemed pack credit is reversed. | [order.refunded](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-refunded.md) |
| `order.expired` | Terminal event emitted when an unpaid or abandoned Reports B2C order expires before completion. | [order.expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-expired.md) |
| `order.pdf_exported` | Fired when the downloadable PDF file for a completed Reports B2C order finishes generating. | [order.pdf_exported](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-pdf-exported.md) |
| `order.share_link_created` | Fired when a tokenized public/shareable link is created for a Reports B2C order. | [order.share_link_created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-share-link-created.md) |
| `order.share_link_revoked` | Fired when a previously issued tokenized share link for a Reports B2C order is revoked. | [order.share_link_revoked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-order-share-link-revoked.md) |
| `pack_order.paid` | Fired when a prepaid report pack purchase succeeds and report credits are granted to the customer. | [pack_order.paid](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-pack-order-paid.md) |
| `pack_order.expired` | Fired when an unpaid prepaid report pack checkout expires before payment settlement. | [pack_order.expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-pack-order-expired.md) |
| `webhook.test` | Synthetic signed test delivery emitted by `POST /v3/reports-b2c/webhooks/:id/test` to verify connectivity and canonical JSON HMAC-SHA256 verification. | [webhook.test](https://docs.verifik.co/verifik-ko/resources/webhooks/events/reports-b2c-webhook-test.md) |
| `auth.login.succeeded` | Fired whenever an end user completes SmartAccess authentication and a server-side `AuthSession` + access JWT are issued. | [auth.login.succeeded](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-login-succeeded.md) |
| `auth.session.revoked` | Fired when a single `AuthSession` or all active sessions for a user are revoked by the user or an operator. | [auth.session.revoked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-session-revoked.md) |
| `auth.user.blocked` | Fired when an operator blocks an `AuthUser`, immediately revoking all active sessions and pending magic links. | [auth.user.blocked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-user-blocked.md) |
| `auth.user.unblocked` | Fired when an operator restores a previously blocked `AuthUser` back to `active` status. | [auth.user.unblocked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-user-unblocked.md) |
| `auth.user.erased` | Terminal compliance event fired when an operator permanently erases an `AuthUser` along with all sessions, passkeys, MFA factors, and tokens. | [auth.user.erased](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-user-erased.md) |
| `auth.passkey.registered` | Fired when an end user registers a new FIDO2 / WebAuthn passkey credential on their SmartAccess account. | [auth.passkey.registered](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-passkey-registered.md) |
| `auth.passkey.revoked` | Fired when a FIDO2 passkey credential is deleted or revoked by the user or an operator. | [auth.passkey.revoked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-passkey-revoked.md) |
| `auth.mfa.enrolled` | Fired when an end user confirms enrollment of a TOTP authenticator app for multi-factor authentication. | [auth.mfa.enrolled](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-mfa-enrolled.md) |
| `auth.mfa.reset` | Fired when an operator resets a user's enrolled MFA factors (for example during verified account recovery). | [auth.mfa.reset](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-mfa-reset.md) |
| `auth.account_locked` | Fired when SmartAccess Risk Shield or repeated failed OTP attempts temporarily lock an account. | [auth.account_locked](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-account-locked.md) |
| `auth.new_device` | Fired when a successful login is detected from a previously unseen device fingerprint or user agent. | [auth.new_device](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-new-device.md) |
| `auth.step_up_completed` | Fired when an end user completes an action-bound AAL2 Step-Up authentication challenge (includes `sandbox: true \| false`). | [auth.step_up_completed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-step-up-completed.md) |
| `auth.webhook.test` | Synthetic signed event dispatched by `POST /v3/auth/webhooks/:projectFlowId/test` to verify HMAC-SHA256 verification and connectivity. | [auth.webhook.test](https://docs.verifik.co/verifik-ko/resources/webhooks/events/auth-webhook-test.md) |

---

### 전체 `type` 예시

#### 온보딩 (Smart Enroll)

| 접미사 | 전체 `type` 예시 |
| --- | --- |
| `email_validation_created` | `onboarding_email_validation_created` |
| `app_registration_sync_sign_up_form` | `onboarding_app_registration_sync_sign_up_form` |
| `app_registration_completed` | `onboarding_app_registration_completed` |

#### 로그인 플로우

`projectFlow.type`이 **`login`**이면 동일한 접미사가 `login_email_validation_created`와 같이 됩니다.

### 관련 페이지

- [Smart Enroll (KYC) 웹훅](/verifik-ko/resources/smart-enroll-kyc-webhooks) — 온보딩 타임라인 및 수동 검토 동작
- [SmartFleet 웹훅](/verifik-ko/resources/smart-fleet-webhooks) — `fleet_alert_*` 모니터링 이벤트
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks) — `smart_batch_*` 리포트·배치 이벤트
- [Reports B2C 웹훅](/verifik-ko/resources/reports-b2c-webhooks) — `/v3/reports-b2c/webhooks` 주문·팩 이벤트
- [웹훅 연동](/verifik-ko/resources/webhook-integration) — 샘플 수신 서버
- [웹훅 개요](/verifik-ko/resources/webhooks)
