# Smart Enroll (KYC) Webhook

> 手動検証や完了ステータスを含む Smart Enroll オンボーディングフローの Webhook タイムラインとイベント種別。

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/smart-enroll-kyc-webhooks/
### 概要

Smart Enroll（オンボーディング）は **ProjectFlow** に紐づけられた **Webhook** を使用します。フローに有効な Webhook が設定されていると、アプリ登録、メール/電話 OTP、本人確認書類、生体認証および関連モジュールのライフサイクルイベントがキュー登録・配信されます。

全イベント一覧は [対応イベント一覧](/verifik-ja/resources/supported-events) をご覧ください。このページでは **Smart Enroll の一般的な発火順序**、**ペイロード形式**、および **手動確認と完了（`COMPLETED`）の挙動** を解説します。

> **INFO: ペイロード形式**

すべての配信はトップレベルに **`type`** と **`object`** を持つ JSON です:

```json
{
  "type": "onboarding_app_registration_completed",
  "object": { }
}
```

- **`type`** = `${projectFlow.type}_${suffix}` — Smart Enroll では接頭辞は常に **`onboarding`** です。
- **`object`** = 主要エンティティのスナップショット（`appRegistration`、`emailValidation`、`documentValidation` など）。**OTP 値は削除されます。**
- **sync** から発火する `app_registration_*` イベントには、紐づけられている場合 `webhook` 参照も含まれます。

連携実装では新しい任意フィールドの追加を許容するようにしてください。

> **TIP: イベント命名規則**

| パターン | サフィックス形式 | 例 |
| --- | --- | --- |
| ステータスが **`ONGOING`** のままの **Sync** | `app_registration_sync_<step>` (snake_case) | `app_registration_sync_sign_up_form` |
| ステータスが **変化する** **Sync** (`end`, `skipKYC`) | `app_registration_<status>` | `app_registration_completed` |
| **管理者オーバーライド** (`adminOverride`) | `app_registration_<new_status>` | `app_registration_completed` |
| **メール / 電話** OTP | `email_validation_<action>` または `phone_validation_<action>` | `email_validation_validated` |

すべてのサフィックスには `onboarding_` 接頭辞が付き、`onboarding_email_validation_created` のような完全 `type` になります。実装では**完全な `type`** で判定してください。

---

### Smart Enroll タイムライン

順序はプロジェクト設定（任意ステップ、skip KYC、ゲートウェイ）により異なります。下図は**一般的な正常フロー**と主要イベントの発火ポイントを示します。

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

### 発火順ライフサイクルイベント

以下のインタラクティブ表は、Smart Enroll イベントを**通常発火する順序**で一覧表示します。各行をクリックして正確な JSON ペイロード、HTTP ヘッダー、フィールドリファレンス、配信・リトライ仕様、受信ハンドラーコードを確認できます。

| # | イベント種別 | 発火タイミング | リファレンス (.md) |
| --- | --- | --- | --- |
| 1 | `onboarding_app_registration_created` | Fired immediately when a new SmartEnroll onboarding session (`AppRegistration`) is created for an end user. | [onboarding_app_registration_created](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-app-registration-created.md) |
| 2 | `onboarding_app_registration_sync_sign_up_form` | Fired when the enrollee submits the SmartEnroll sign-up form via `sync` while registration status remains `ONGOING`. | [onboarding_app_registration_sync_sign_up_form](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-app-registration-sync-sign-up-form.md) |
| 3 | `onboarding_email_validation_created` | Fired when Verifik creates an `EmailValidation` record and dispatches the initial verification OTP email. | [onboarding_email_validation_created](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-email-validation-created.md) |
| 3a | `onboarding_email_validation_resend` | Fired when the enrollee requests a resend of the email OTP while the previous pending validation is still valid. | [onboarding_email_validation_resend](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-email-validation-resend.md) |
| 3b | `onboarding_email_validation_validated` | Fired when the enrollee submits the correct email OTP (or valid demo OTP on demo projects) and email ownership is confirmed. | [onboarding_email_validation_validated](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-email-validation-validated.md) |
| 3c | `onboarding_email_validation_otp_incorect` | Fired when an enrollee submits an incorrect email OTP code. Note the exact single-`r` API spelling: `incorect`. | [onboarding_email_validation_otp_incorect](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-email-validation-otp-incorect.md) |
| 3d | `onboarding_email_validation_failed` | Fired when an `EmailValidation` transitions to `failed` (for example after exceeding max OTP attempts or email delivery rejection). | [onboarding_email_validation_failed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-email-validation-failed.md) |
| 3e | `onboarding_email_validation_expired` | Fired when an email OTP validation session expires (~10 minutes) before the user enters the correct code. | [onboarding_email_validation_expired](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-email-validation-expired.md) |
| 4 | `onboarding_phone_validation_created` | Fired when Verifik creates a `PhoneValidation` session and sends the initial OTP via SMS or WhatsApp. | [onboarding_phone_validation_created](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-phone-validation-created.md) |
| 4a | `onboarding_phone_validation_resend` | Fired when a phone OTP is resent via SMS or WhatsApp for the same pending `PhoneValidation` session. | [onboarding_phone_validation_resend](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-phone-validation-resend.md) |
| 4b | `onboarding_phone_validation_validated` | Fired when the enrollee submits the correct SMS or WhatsApp OTP code and phone ownership is confirmed. | [onboarding_phone_validation_validated](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-phone-validation-validated.md) |
| 4c | `onboarding_phone_validation_otp_incorect` | Fired when an enrollee enters a wrong SMS/WhatsApp OTP code. Matches exact single-`r` API spelling (`incorect`). | [onboarding_phone_validation_otp_incorect](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-phone-validation-otp-incorect.md) |
| 4d | `onboarding_phone_validation_failed` | Fired when a `PhoneValidation` moves to `failed` due to max OTP failures or undeliverable carrier/WhatsApp status. | [onboarding_phone_validation_failed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-phone-validation-failed.md) |
| 4e | `onboarding_phone_validation_expired` | Fired when a phone OTP session expires before the enrollee enters the valid code. | [onboarding_phone_validation_expired](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-phone-validation-expired.md) |
| 5 | `onboarding_app_registration_sync_instructions` | Fired when the enrollee progresses past the document/biometric capture instructions step via `sync`. | [onboarding_app_registration_sync_instructions](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-app-registration-sync-instructions.md) |
| 5a | `onboarding_document_liveness_failed` | Fired when SmartEnroll Step 2 Document Liveness detects a spoofed ID (screen replay, printed copy, portrait swap, or digital forgery) BEFORE returning HTTP 409. | [onboarding_document_liveness_failed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-document-liveness-failed.md) |
| 5b | `onboarding_app_registration_sync_document` | Fired when the document capture step is synced on an `ONGOING` SmartEnroll registration. | [onboarding_app_registration_sync_document](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-app-registration-sync-document.md) |
| 6 | `onboarding_document_validation_created` | Fired when a new SmartEnroll document validation starts after capture (and includes the populated `documentLiveness` summary when Step 2 liveness passed). | [onboarding_document_validation_created](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-document-validation-created.md) |
| 7 | `onboarding_document_validation_source_lookup` | Fired when Verifik finishes cross-checking the extracted document identity against the official source. | [onboarding_document_validation_source_lookup](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-document-validation-source-lookup.md) |
| 7a | `onboarding_document_validation_data_source_error` | Fired when the official source returns invalid/empty data, unsupported document metadata, or a name mismatch during document validation. | [onboarding_document_validation_data_source_error](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-document-validation-data-source-error.md) |
| 7b | `onboarding_document_validation_manual_name_reviewed` | Fired when a staff operator resolves a manual name-comparison review via `PUT /v2/document-validations/:id/manual-name-review`. | [onboarding_document_validation_manual_name_reviewed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-document-validation-manual-name-reviewed.md) |
| 7c | `onboarding_app_registration_sync_liveness` | Fired when the biometric liveness step is synced on an `ONGOING` SmartEnroll registration. | [onboarding_app_registration_sync_liveness](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-app-registration-sync-liveness.md) |
| 8 | `onboarding_biometric_validation_new` | Fired when a new `BiometricValidation` record is created with status `new` (part of the dynamic `biometric_validation_{status}` pattern). | [onboarding_biometric_validation_new](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-biometric-validation-new.md) |
| 8 | `onboarding_biometric_validation_validated` | Fired when the enrollee's passive face liveness check succeeds and meets the project's minimum liveness score threshold. | [onboarding_biometric_validation_validated](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-biometric-validation-validated.md) |
| 8a | `onboarding_biometric_validation_failed` | Fired when a `BiometricValidation` transitions to `failed` (dynamic `biometric_validation_{status}` event). | [onboarding_biometric_validation_failed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-biometric-validation-failed.md) |
| 8a | `onboarding_biometric_validation_liveness_failed` | Fired when passive face liveness explicitly rejects the selfie capture as a suspected spoof or non-live presentation. | [onboarding_biometric_validation_liveness_failed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-biometric-validation-liveness-failed.md) |
| 8b | `onboarding_biometrics_liveness_score_not_acceptable` | Fired when the computed face liveness score falls below the `ProjectFlow` minimum threshold (`livenessMinScore`). | [onboarding_biometrics_liveness_score_not_acceptable](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-biometrics-liveness-score-not-acceptable.md) |
| 8c | `onboarding_app_registration_person_already_set` | Fired when a biometric or liveness step attempts to attach a `Person` to an `AppRegistration` that already has a linked `Person`. | [onboarding_app_registration_person_already_set](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-app-registration-person-already-set.md) |
| 8d | `onboarding_biometric_validation_created_person` | Fired when a biometric validation enrolls the user's face into a Verifik `Collection` and creates a new `Person` record. | [onboarding_biometric_validation_created_person](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-biometric-validation-created-person.md) |
| 9 | `onboarding_face_verification_compare` | Fired when 1:1 facial comparison between the live selfie and the ID document portrait finishes, including `compareResult`. | [onboarding_face_verification_compare](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-face-verification-compare.md) |
| 9a | `onboarding_information_validation_background_check` | Fired when automated background, sanctions, or criminal screening checks attached to an onboarding flow complete. | [onboarding_information_validation_background_check](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-information-validation-background-check.md) |
| 9b | `onboarding_information_validation_updated` | Fired when normalized identity information is synced or updated on an `InformationValidation` record from document-driven flows. | [onboarding_information_validation_updated](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-information-validation-updated.md) |
| 10 | `onboarding_document_validation_manual_verification_required` | Fired when a document validation is flagged for manual compliance review, blocking automatic `COMPLETED` status on the parent registration. | [onboarding_document_validation_manual_verification_required](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-document-validation-manual-verification-required.md) |
| 10a | `onboarding_verification_session_updated` | Fired whenever the unified verification session attached to a SmartEnroll ProjectFlow transitions state or updates step completion metadata. | [onboarding_verification_session_updated](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-verification-session-updated.md) |
| 11 | `onboarding_app_registration_completed` | Terminal success event emitted when SmartEnroll completeness checks pass (via `sync` `end` or staff `adminOverride`) and status becomes `COMPLETED`. | [onboarding_app_registration_completed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-app-registration-completed.md) |
| 11 | `onboarding_app_registration_completed_without_kyc` | Terminal event fired when the enrollee uses the `skipKYC` path on a ProjectFlow that explicitly permits skipping KYC verification. | [onboarding_app_registration_completed_without_kyc](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-app-registration-completed-without-kyc.md) |
| 11 | `onboarding_app_registration_failed` | Terminal failure event emitted when SmartEnroll reaches `FAILED` via `sync` `end` completeness evaluation or staff `adminOverride` rejection. | [onboarding_app_registration_failed](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-app-registration-failed.md) |
| 11 | `onboarding_app_registration_needs_manual_verification` | Fired when `sync` `end` evaluates completeness and finds unresolved blockers (such as manual document or name review), holding status at `NEEDS_MANUAL_VERIFICATION`. | [onboarding_app_registration_needs_manual_verification](https://docs.verifik.co/verifik-ja/resources/webhooks/events/onboarding-app-registration-needs-manual-verification.md) |

---

### 手動確認 vs. `COMPLETED`

> **WARNING: 重要な挙動**

- **`NEEDS_MANUAL_VERIFICATION`** は、運用担当者が保留中の確認（書類の手動確認など）を解決するまで登録完了が**ブロック**されていることを示します。
- リクエストに `status: "COMPLETED"` が含まれる **`sync` `end`** が常に `app_registration_completed` を発火すると想定し**ないでください**。サーバーはフロー完了ルールに基づいてステータスを判定し、代わりに `app_registration_needs_manual_verification` を送信する場合があります。
- ブロッカー解消後、後続の **sync** または **adminOverride** により `COMPLETED` へ遷移し `app_registration_completed` が配信されます。
- ネットワーク上の実際の到着順はミリ秒単位で前後し得るため、冪等性を前提に設計してください。

---

### 関連リソース

- [対応イベント一覧](/verifik-ja/resources/supported-events) — 全イベントカタログとリファレンス表
- [Webhook 連携](/verifik-ja/resources/webhook-integration) — 受信サーバーサンプル
- [Webhook 概要](/verifik-ja/resources/webhooks)
