# Smart Enroll (KYC) 웹훅

> 수동 검증 및 완료를 포함한 Smart Enroll 온보딩 플로우의 웹훅 타임라인과 이벤트 유형을 설명합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/smart-enroll-kyc-webhooks/
### 개요

Smart Enroll(온보딩)은 **ProjectFlow**에 연결된 **웹훅**을 사용합니다. 플로우에 활성 웹훅이 있으면 Verifik은 앱 등록, 이메일/전화번호 OTP, 문서, 생체인증 및 관련 모듈의 수명 주기 이벤트를 대기열에 등록해 전송합니다.

전체 이벤트 카탈로그는 [지원되는 이벤트](/verifik-ko/resources/supported-events)를 참고하세요. 이 페이지는 **일반적인 Smart Enroll 순서**, **페이로드 구조**, **수동 검증과 완료(`COMPLETED`)의 차이**에 집중합니다.

> **INFO: 페이로드 구조**

모든 전송은 최상위 **`type`**과 **`object`**를 포함하는 JSON입니다:

```json
{
  "type": "onboarding_app_registration_completed",
  "object": { }
}
```

- **`type`** = `${projectFlow.type}_${suffix}` — Smart Enroll의 접두사는 항상 **`onboarding`**입니다.
- **`object`** = 주요 엔티티 스냅샷(`appRegistration`, `emailValidation`, `documentValidation` 등). **OTP 값은 제거됩니다.**
- **sync**에서 발생하는 `app_registration_*` 이벤트에는 플로우가 연결된 경우 `webhook` 참조도 포함됩니다.

연동 코드는 새로운 선택 필드가 추가되어도 호환되도록 설계하세요.

> **TIP: 이벤트 이름 규칙**

| 패턴 | 접미사 형식 | 예시 |
| --- | --- | --- |
| 상태가 **`ONGOING`**으로 유지되는 **Sync** | `app_registration_sync_<step>` (snake_case) | `app_registration_sync_sign_up_form` |
| 상태가 **변경되는** **Sync** (`end`, `skipKYC`) | `app_registration_<status>` | `app_registration_completed` |
| **관리자 재정의** (`adminOverride`) | `app_registration_<new_status>` | `app_registration_completed` |
| **이메일 / 전화번호** OTP | `email_validation_<action>` 또는 `phone_validation_<action>` | `email_validation_validated` |

모든 접미사는 `onboarding_` 접두사가 붙어 전체 `type`(예: `onboarding_email_validation_created`)이 됩니다. 코드에서는 **전체 `type`**으로 분기하세요.

---

### Smart Enroll 타임라인

순서는 프로젝트 설정(선택 단계, skip KYC, 게이트웨이)에 따라 달라집니다. 아래 다이어그램은 **일반적인 정상 경로**와 주요 이벤트 발생 시점을 보여줍니다.

```mermaid
flowchart TD
    start["User opens link"] -->|"app_registration_created"| form["Sign-up form"]
    form -->|"app_registration_sync_sign_up_form"| otp["Email + Phone OTP"]
    otp -->|"email_validation_created\nphone_validation_created"| otpDone["OTP validated"]
    otpDone -->|"email_validation_validated\nphone_validation_validated"| instructions["Instructions"]
    instructions -->|"app_registration_sync_instructions"| doc["Document scan"]
    doc -->|"document_liveness_failed"| dlReject["409 Document Liveness Failed"]
    doc -->|"document_validation_created (+ documentLiveness)"| source["Official source lookup"]
    source -->|"document_validation_source_lookup"| liveness["Liveness / biometric"]
    liveness -->|"biometric_validation_validated"| face["Face comparison"]
    face -->|"face_verification_compare"| syncEnd["sync: end"]
    syncEnd -->|"app_registration_completed"| done["COMPLETED"]
    syncEnd -->|"app_registration_needs_manual_verification"| manual["Manual review"]
    manual -->|"resolve blockers"| syncEnd
    skipPath["Skip KYC path"] -->|"app_registration_completed_without_kyc"| done
```

---

### 순서별 수명 주기 이벤트

아래 대화형 테이블은 Smart Enroll 이벤트를 **일반적으로 발생하는 순서**대로 나열합니다. 각 행을 클릭해 정확한 JSON 페이로드, HTTP 헤더, 필드 레퍼런스, 전달/재시도 계약 및 수신 핸들러 코드를 확인하세요.

| # | 이벤트 유형 | 발생 시점 | 레퍼런스 (.md) |
| --- | --- | --- | --- |
| 1 | `onboarding_app_registration_created` | Fired immediately when a new SmartEnroll onboarding session (`AppRegistration`) is created for an end user. | [onboarding_app_registration_created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-created.md) |
| 2 | `onboarding_app_registration_sync_sign_up_form` | Fired when the enrollee submits the SmartEnroll sign-up form via `sync` while registration status remains `ONGOING`. | [onboarding_app_registration_sync_sign_up_form](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-sync-sign-up-form.md) |
| 3 | `onboarding_email_validation_created` | Fired when Verifik creates an `EmailValidation` record and dispatches the initial verification OTP email. | [onboarding_email_validation_created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-created.md) |
| 3a | `onboarding_email_validation_resend` | Fired when the enrollee requests a resend of the email OTP while the previous pending validation is still valid. | [onboarding_email_validation_resend](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-resend.md) |
| 3b | `onboarding_email_validation_validated` | Fired when the enrollee submits the correct email OTP (or valid demo OTP on demo projects) and email ownership is confirmed. | [onboarding_email_validation_validated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-validated.md) |
| 3c | `onboarding_email_validation_otp_incorect` | Fired when an enrollee submits an incorrect email OTP code. Note the exact single-`r` API spelling: `incorect`. | [onboarding_email_validation_otp_incorect](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-otp-incorect.md) |
| 3d | `onboarding_email_validation_failed` | Fired when an `EmailValidation` transitions to `failed` (for example after exceeding max OTP attempts or email delivery rejection). | [onboarding_email_validation_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-failed.md) |
| 3e | `onboarding_email_validation_expired` | Fired when an email OTP validation session expires (~10 minutes) before the user enters the correct code. | [onboarding_email_validation_expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-email-validation-expired.md) |
| 4 | `onboarding_phone_validation_created` | Fired when Verifik creates a `PhoneValidation` session and sends the initial OTP via SMS or WhatsApp. | [onboarding_phone_validation_created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-created.md) |
| 4a | `onboarding_phone_validation_resend` | Fired when a phone OTP is resent via SMS or WhatsApp for the same pending `PhoneValidation` session. | [onboarding_phone_validation_resend](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-resend.md) |
| 4b | `onboarding_phone_validation_validated` | Fired when the enrollee submits the correct SMS or WhatsApp OTP code and phone ownership is confirmed. | [onboarding_phone_validation_validated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-validated.md) |
| 4c | `onboarding_phone_validation_otp_incorect` | Fired when an enrollee enters a wrong SMS/WhatsApp OTP code. Matches exact single-`r` API spelling (`incorect`). | [onboarding_phone_validation_otp_incorect](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-otp-incorect.md) |
| 4d | `onboarding_phone_validation_failed` | Fired when a `PhoneValidation` moves to `failed` due to max OTP failures or undeliverable carrier/WhatsApp status. | [onboarding_phone_validation_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-failed.md) |
| 4e | `onboarding_phone_validation_expired` | Fired when a phone OTP session expires before the enrollee enters the valid code. | [onboarding_phone_validation_expired](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-phone-validation-expired.md) |
| 5 | `onboarding_app_registration_sync_instructions` | Fired when the enrollee progresses past the document/biometric capture instructions step via `sync`. | [onboarding_app_registration_sync_instructions](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-sync-instructions.md) |
| 5a | `onboarding_document_liveness_failed` | Fired when SmartEnroll Step 2 Document Liveness detects a spoofed ID (screen replay, printed copy, portrait swap, or digital forgery) BEFORE returning HTTP 409. | [onboarding_document_liveness_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-liveness-failed.md) |
| 5b | `onboarding_app_registration_sync_document` | Fired when the document capture step is synced on an `ONGOING` SmartEnroll registration. | [onboarding_app_registration_sync_document](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-sync-document.md) |
| 6 | `onboarding_document_validation_created` | Fired when a new SmartEnroll document validation starts after capture (and includes the populated `documentLiveness` summary when Step 2 liveness passed). | [onboarding_document_validation_created](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-validation-created.md) |
| 7 | `onboarding_document_validation_source_lookup` | Fired when Verifik finishes cross-checking the extracted document identity against the official source. | [onboarding_document_validation_source_lookup](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-validation-source-lookup.md) |
| 7a | `onboarding_document_validation_data_source_error` | Fired when the official source returns invalid/empty data, unsupported document metadata, or a name mismatch during document validation. | [onboarding_document_validation_data_source_error](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-validation-data-source-error.md) |
| 7b | `onboarding_document_validation_manual_name_reviewed` | Fired when a staff operator resolves a manual name-comparison review via `PUT /v2/document-validations/:id/manual-name-review`. | [onboarding_document_validation_manual_name_reviewed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-validation-manual-name-reviewed.md) |
| 7c | `onboarding_app_registration_sync_liveness` | Fired when the biometric liveness step is synced on an `ONGOING` SmartEnroll registration. | [onboarding_app_registration_sync_liveness](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-sync-liveness.md) |
| 8 | `onboarding_biometric_validation_new` | Fired when a new `BiometricValidation` record is created with status `new` (part of the dynamic `biometric_validation_{status}` pattern). | [onboarding_biometric_validation_new](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometric-validation-new.md) |
| 8 | `onboarding_biometric_validation_validated` | Fired when the enrollee's passive face liveness check succeeds and meets the project's minimum liveness score threshold. | [onboarding_biometric_validation_validated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometric-validation-validated.md) |
| 8a | `onboarding_biometric_validation_failed` | Fired when a `BiometricValidation` transitions to `failed` (dynamic `biometric_validation_{status}` event). | [onboarding_biometric_validation_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometric-validation-failed.md) |
| 8a | `onboarding_biometric_validation_liveness_failed` | Fired when passive face liveness explicitly rejects the selfie capture as a suspected spoof or non-live presentation. | [onboarding_biometric_validation_liveness_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometric-validation-liveness-failed.md) |
| 8b | `onboarding_biometrics_liveness_score_not_acceptable` | Fired when the computed face liveness score falls below the `ProjectFlow` minimum threshold (`livenessMinScore`). | [onboarding_biometrics_liveness_score_not_acceptable](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometrics-liveness-score-not-acceptable.md) |
| 8c | `onboarding_app_registration_person_already_set` | Fired when a biometric or liveness step attempts to attach a `Person` to an `AppRegistration` that already has a linked `Person`. | [onboarding_app_registration_person_already_set](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-person-already-set.md) |
| 8d | `onboarding_biometric_validation_created_person` | Fired when a biometric validation enrolls the user's face into a Verifik `Collection` and creates a new `Person` record. | [onboarding_biometric_validation_created_person](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-biometric-validation-created-person.md) |
| 9 | `onboarding_face_verification_compare` | Fired when 1:1 facial comparison between the live selfie and the ID document portrait finishes, including `compareResult`. | [onboarding_face_verification_compare](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-face-verification-compare.md) |
| 9a | `onboarding_information_validation_background_check` | Fired when automated background, sanctions, or criminal screening checks attached to an onboarding flow complete. | [onboarding_information_validation_background_check](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-information-validation-background-check.md) |
| 9b | `onboarding_information_validation_updated` | Fired when normalized identity information is synced or updated on an `InformationValidation` record from document-driven flows. | [onboarding_information_validation_updated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-information-validation-updated.md) |
| 10 | `onboarding_document_validation_manual_verification_required` | Fired when a document validation is flagged for manual compliance review, blocking automatic `COMPLETED` status on the parent registration. | [onboarding_document_validation_manual_verification_required](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-document-validation-manual-verification-required.md) |
| 10a | `onboarding_verification_session_updated` | Fired whenever the unified verification session attached to a SmartEnroll ProjectFlow transitions state or updates step completion metadata. | [onboarding_verification_session_updated](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-verification-session-updated.md) |
| 11 | `onboarding_app_registration_completed` | Terminal success event emitted when SmartEnroll completeness checks pass (via `sync` `end` or staff `adminOverride`) and status becomes `COMPLETED`. | [onboarding_app_registration_completed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-completed.md) |
| 11 | `onboarding_app_registration_completed_without_kyc` | Terminal event fired when the enrollee uses the `skipKYC` path on a ProjectFlow that explicitly permits skipping KYC verification. | [onboarding_app_registration_completed_without_kyc](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-completed-without-kyc.md) |
| 11 | `onboarding_app_registration_failed` | Terminal failure event emitted when SmartEnroll reaches `FAILED` via `sync` `end` completeness evaluation or staff `adminOverride` rejection. | [onboarding_app_registration_failed](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-failed.md) |
| 11 | `onboarding_app_registration_needs_manual_verification` | Fired when `sync` `end` evaluates completeness and finds unresolved blockers (such as manual document or name review), holding status at `NEEDS_MANUAL_VERIFICATION`. | [onboarding_app_registration_needs_manual_verification](https://docs.verifik.co/verifik-ko/resources/webhooks/events/onboarding-app-registration-needs-manual-verification.md) |

---

### 수동 검증 vs. `COMPLETED`

> **WARNING: 주요 동작**

- **`NEEDS_MANUAL_VERIFICATION`**은 운영팀이 보류 중인 확인(예: 문서 수동 검증)을 해결할 때까지 등록 완료가 **차단**된 상태를 의미합니다.
- 요청에 `status: "COMPLETED"`가 포함된 모든 **`sync` `end`**가 `app_registration_completed`를 발생시킨다고 가정하지 **마세요**. 서버가 플로우 완료 규칙에 따라 상태를 결정하며 `app_registration_needs_manual_verification`을 보낼 수 있습니다.
- 차단 요소가 해소된 후 후속 **sync** 또는 **adminOverride**를 통해 등록이 `COMPLETED`로 전환되고 `app_registration_completed`가 발송됩니다.
- 네트워크 상황에 따라 실제 도착 순서는 밀리초 단위로 달라질 수 있으므로 멱등성을 고려해 설계하세요.

---

### 관련 리소스

- [지원되는 이벤트](/verifik-ko/resources/supported-events) — 전체 이벤트 카탈로그 및 레퍼런스 테이블
- [웹훅 연동](/verifik-ko/resources/webhook-integration) — 샘플 수신 서버
- [웹훅 개요](/verifik-ko/resources/webhooks)
