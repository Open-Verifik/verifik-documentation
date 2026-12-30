# Webhooks Smart Enroll (KYC)

> Chronologie des webhooks et types d'événements pour les flux d'onboarding Smart Enroll, incluant la révision manuelle et la complétion.

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/smart-enroll-kyc-webhooks/
### Vue d'ensemble

Smart Enroll (onboarding) utilise le **webhook** associé au **ProjectFlow**. Lorsque le flux dispose d'un webhook actif, Verifik met en file les événements de cycle de vie concernant l'inscription d'application, les OTP e-mail/téléphone, les documents, la biométrie et les modules associés.

Pour le catalogue complet des événements, consultez [Événements pris en charge](/verifik-fr/resources/supported-events). Cette page présente **l'ordre habituel Smart Enroll**, le **format du payload** et le comportement **révision manuelle vs. complété**.

> **INFO: Format du payload**

Chaque livraison est un JSON comportant deux champs racine **`type`** et **`object`** :

```json
{
  "type": "onboarding_app_registration_completed",
  "object": { }
}
```

- **`type`** = `${projectFlow.type}_${suffix}` — pour Smart Enroll, le préfixe est toujours **`onboarding`**.
- **`object`** = instantané de l'entité principale (`appRegistration`, `emailValidation`, `documentValidation`, etc.). **Les codes OTP sont supprimés.**
- Les événements `app_registration_*` issus de **sync** incluent également la référence `webhook` lorsque le flux est lié à un webhook.

Votre intégration doit tolérer l'ajout de nouveaux champs facultatifs.

> **TIP: Règles de nommage des événements**

| Modèle | Format du suffixe | Exemple |
| --- | --- | --- |
| **Sync** tant que le statut reste **`ONGOING`** | `app_registration_sync_<step>` (snake_case) | `app_registration_sync_sign_up_form` |
| **Sync** lorsque le statut **change** (`end`, `skipKYC`) | `app_registration_<status>` | `app_registration_completed` |
| **Action administrateur** (`adminOverride`) | `app_registration_<new_status>` | `app_registration_completed` |
| **OTP E-mail / Téléphone** | `email_validation_<action>` ou `phone_validation_<action>` | `email_validation_validated` |

Tous les suffixes prennent le préfixe `onboarding_` pour former le `type` complet (ex. `onboarding_email_validation_created`). Filtrez sur le **`type` complet** dans votre code.

---

### Chronologie Smart Enroll

L'ordre varie selon la configuration du projet (étapes facultatives, skip KYC, passerelles). Le diagramme ci-dessous montre un **parcours nominal habituel** et le moment où les principaux événements se déclenchent.

```mermaid
flowchart TD
    start["L'utilisateur ouvre le lien"] -->|"app_registration_created"| form["Formulaire d'inscription"]
    form -->|"app_registration_sync_sign_up_form"| otp["OTP par e-mail + téléphone"]
    otp -->|"email_validation_created\nphone_validation_created"| otpDone["OTP validé"]
    otpDone -->|"email_validation_validated\nphone_validation_validated"| instructions["Instructions"]
    instructions -->|"app_registration_sync_instructions"| doc["Numérisation de document"]
    doc -->|"document_liveness_failed"| dlReject["409 Échec de la vivacité du document"]
    doc -->|"document_validation_created (+ documentLiveness)"| source["Consultation de la source officielle"]
    source -->|"document_validation_source_lookup"| liveness["Vivacité / biométrie"]
    liveness -->|"biometric_validation_validated"| face["Comparaison faciale"]
    face -->|"face_verification_compare"| syncEnd["sync: end"]
    syncEnd -->|"app_registration_completed"| done["COMPLETED"]
    syncEnd -->|"app_registration_needs_manual_verification"| manual["Examen manuel"]
    manual -->|"résoudre les blocages"| syncEnd
    skipPath["Parcours sans KYC"] -->|"app_registration_completed_without_kyc"| done
```

---

### Événements du cycle de vie dans l'ordre

Le tableau interactif ci-dessous présente les événements Smart Enroll dans **l'ordre dans lequel ils se déclenchent généralement**. Cliquez sur une ligne pour inspecter le payload JSON exact, les en-têtes HTTP, la référence des champs, le contrat de livraison et des extraits de code récepteur.

| # | Type d'événement | Déclenchement | Référence (.md) |
| --- | --- | --- | --- |
| 1 | `onboarding_app_registration_created` | Fired immediately when a new SmartEnroll onboarding session (`AppRegistration`) is created for an end user. | [onboarding_app_registration_created](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-app-registration-created.md) |
| 2 | `onboarding_app_registration_sync_sign_up_form` | Fired when the enrollee submits the SmartEnroll sign-up form via `sync` while registration status remains `ONGOING`. | [onboarding_app_registration_sync_sign_up_form](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-app-registration-sync-sign-up-form.md) |
| 3 | `onboarding_email_validation_created` | Fired when Verifik creates an `EmailValidation` record and dispatches the initial verification OTP email. | [onboarding_email_validation_created](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-email-validation-created.md) |
| 3a | `onboarding_email_validation_resend` | Fired when the enrollee requests a resend of the email OTP while the previous pending validation is still valid. | [onboarding_email_validation_resend](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-email-validation-resend.md) |
| 3b | `onboarding_email_validation_validated` | Fired when the enrollee submits the correct email OTP (or valid demo OTP on demo projects) and email ownership is confirmed. | [onboarding_email_validation_validated](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-email-validation-validated.md) |
| 3c | `onboarding_email_validation_otp_incorect` | Fired when an enrollee submits an incorrect email OTP code. Note the exact single-`r` API spelling: `incorect`. | [onboarding_email_validation_otp_incorect](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-email-validation-otp-incorect.md) |
| 3d | `onboarding_email_validation_failed` | Fired when an `EmailValidation` transitions to `failed` (for example after exceeding max OTP attempts or email delivery rejection). | [onboarding_email_validation_failed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-email-validation-failed.md) |
| 3e | `onboarding_email_validation_expired` | Fired when an email OTP validation session expires (~10 minutes) before the user enters the correct code. | [onboarding_email_validation_expired](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-email-validation-expired.md) |
| 4 | `onboarding_phone_validation_created` | Fired when Verifik creates a `PhoneValidation` session and sends the initial OTP via SMS or WhatsApp. | [onboarding_phone_validation_created](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-phone-validation-created.md) |
| 4a | `onboarding_phone_validation_resend` | Fired when a phone OTP is resent via SMS or WhatsApp for the same pending `PhoneValidation` session. | [onboarding_phone_validation_resend](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-phone-validation-resend.md) |
| 4b | `onboarding_phone_validation_validated` | Fired when the enrollee submits the correct SMS or WhatsApp OTP code and phone ownership is confirmed. | [onboarding_phone_validation_validated](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-phone-validation-validated.md) |
| 4c | `onboarding_phone_validation_otp_incorect` | Fired when an enrollee enters a wrong SMS/WhatsApp OTP code. Matches exact single-`r` API spelling (`incorect`). | [onboarding_phone_validation_otp_incorect](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-phone-validation-otp-incorect.md) |
| 4d | `onboarding_phone_validation_failed` | Fired when a `PhoneValidation` moves to `failed` due to max OTP failures or undeliverable carrier/WhatsApp status. | [onboarding_phone_validation_failed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-phone-validation-failed.md) |
| 4e | `onboarding_phone_validation_expired` | Fired when a phone OTP session expires before the enrollee enters the valid code. | [onboarding_phone_validation_expired](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-phone-validation-expired.md) |
| 5 | `onboarding_app_registration_sync_instructions` | Fired when the enrollee progresses past the document/biometric capture instructions step via `sync`. | [onboarding_app_registration_sync_instructions](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-app-registration-sync-instructions.md) |
| 5a | `onboarding_document_liveness_failed` | Fired when SmartEnroll Step 2 Document Liveness detects a spoofed ID (screen replay, printed copy, portrait swap, or digital forgery) BEFORE returning HTTP 409. | [onboarding_document_liveness_failed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-document-liveness-failed.md) |
| 5b | `onboarding_app_registration_sync_document` | Fired when the document capture step is synced on an `ONGOING` SmartEnroll registration. | [onboarding_app_registration_sync_document](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-app-registration-sync-document.md) |
| 6 | `onboarding_document_validation_created` | Fired when a new SmartEnroll document validation starts after capture (and includes the populated `documentLiveness` summary when Step 2 liveness passed). | [onboarding_document_validation_created](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-document-validation-created.md) |
| 7 | `onboarding_document_validation_source_lookup` | Fired when Verifik finishes cross-checking the extracted document identity against the official source. | [onboarding_document_validation_source_lookup](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-document-validation-source-lookup.md) |
| 7a | `onboarding_document_validation_data_source_error` | Fired when the official source returns invalid/empty data, unsupported document metadata, or a name mismatch during document validation. | [onboarding_document_validation_data_source_error](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-document-validation-data-source-error.md) |
| 7b | `onboarding_document_validation_manual_name_reviewed` | Fired when a staff operator resolves a manual name-comparison review via `PUT /v2/document-validations/:id/manual-name-review`. | [onboarding_document_validation_manual_name_reviewed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-document-validation-manual-name-reviewed.md) |
| 7c | `onboarding_app_registration_sync_liveness` | Fired when the biometric liveness step is synced on an `ONGOING` SmartEnroll registration. | [onboarding_app_registration_sync_liveness](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-app-registration-sync-liveness.md) |
| 8 | `onboarding_biometric_validation_new` | Fired when a new `BiometricValidation` record is created with status `new` (part of the dynamic `biometric_validation_{status}` pattern). | [onboarding_biometric_validation_new](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-biometric-validation-new.md) |
| 8 | `onboarding_biometric_validation_validated` | Fired when the enrollee's passive face liveness check succeeds and meets the project's minimum liveness score threshold. | [onboarding_biometric_validation_validated](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-biometric-validation-validated.md) |
| 8a | `onboarding_biometric_validation_failed` | Fired when a `BiometricValidation` transitions to `failed` (dynamic `biometric_validation_{status}` event). | [onboarding_biometric_validation_failed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-biometric-validation-failed.md) |
| 8a | `onboarding_biometric_validation_liveness_failed` | Fired when passive face liveness explicitly rejects the selfie capture as a suspected spoof or non-live presentation. | [onboarding_biometric_validation_liveness_failed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-biometric-validation-liveness-failed.md) |
| 8b | `onboarding_biometrics_liveness_score_not_acceptable` | Fired when the computed face liveness score falls below the `ProjectFlow` minimum threshold (`livenessMinScore`). | [onboarding_biometrics_liveness_score_not_acceptable](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-biometrics-liveness-score-not-acceptable.md) |
| 8c | `onboarding_app_registration_person_already_set` | Fired when a biometric or liveness step attempts to attach a `Person` to an `AppRegistration` that already has a linked `Person`. | [onboarding_app_registration_person_already_set](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-app-registration-person-already-set.md) |
| 8d | `onboarding_biometric_validation_created_person` | Fired when a biometric validation enrolls the user's face into a Verifik `Collection` and creates a new `Person` record. | [onboarding_biometric_validation_created_person](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-biometric-validation-created-person.md) |
| 9 | `onboarding_face_verification_compare` | Fired when 1:1 facial comparison between the live selfie and the ID document portrait finishes, including `compareResult`. | [onboarding_face_verification_compare](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-face-verification-compare.md) |
| 9a | `onboarding_information_validation_background_check` | Fired when automated background, sanctions, or criminal screening checks attached to an onboarding flow complete. | [onboarding_information_validation_background_check](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-information-validation-background-check.md) |
| 9b | `onboarding_information_validation_updated` | Fired when normalized identity information is synced or updated on an `InformationValidation` record from document-driven flows. | [onboarding_information_validation_updated](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-information-validation-updated.md) |
| 10 | `onboarding_document_validation_manual_verification_required` | Fired when a document validation is flagged for manual compliance review, blocking automatic `COMPLETED` status on the parent registration. | [onboarding_document_validation_manual_verification_required](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-document-validation-manual-verification-required.md) |
| 10a | `onboarding_verification_session_updated` | Fired whenever the unified verification session attached to a SmartEnroll ProjectFlow transitions state or updates step completion metadata. | [onboarding_verification_session_updated](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-verification-session-updated.md) |
| 11 | `onboarding_app_registration_completed` | Terminal success event emitted when SmartEnroll completeness checks pass (via `sync` `end` or staff `adminOverride`) and status becomes `COMPLETED`. | [onboarding_app_registration_completed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-app-registration-completed.md) |
| 11 | `onboarding_app_registration_completed_without_kyc` | Terminal event fired when the enrollee uses the `skipKYC` path on a ProjectFlow that explicitly permits skipping KYC verification. | [onboarding_app_registration_completed_without_kyc](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-app-registration-completed-without-kyc.md) |
| 11 | `onboarding_app_registration_failed` | Terminal failure event emitted when SmartEnroll reaches `FAILED` via `sync` `end` completeness evaluation or staff `adminOverride` rejection. | [onboarding_app_registration_failed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-app-registration-failed.md) |
| 11 | `onboarding_app_registration_needs_manual_verification` | Fired when `sync` `end` evaluates completeness and finds unresolved blockers (such as manual document or name review), holding status at `NEEDS_MANUAL_VERIFICATION`. | [onboarding_app_registration_needs_manual_verification](https://docs.verifik.co/verifik-fr/resources/webhooks/events/onboarding-app-registration-needs-manual-verification.md) |

---

### Révision manuelle vs. `COMPLETED`

> **WARNING: Comportement clé**

- **`NEEDS_MANUAL_VERIFICATION`** signifie que l'inscription est **bloquée** tant que l'équipe opérationnelle n'a pas résolu les vérifications en attente (ex. vérification manuelle du document).
- Ne supposez **pas** que tout **`sync` `end`** avec `status: "COMPLETED"` émet `app_registration_completed`. Le serveur détermine le statut selon les règles de complétude du flux et peut émettre `app_registration_needs_manual_verification` à la place.
- Une fois les blocages levés, un **`sync`** ultérieur ou un **`adminOverride`** peut faire passer l'inscription à `COMPLETED` et émettre `app_registration_completed`.
- L'ordre réel d'arrivée sur le réseau peut différer de quelques millisecondes — concevez votre récepteur de manière idempotente.

---

### Ressources associées

- [Événements pris en charge](/verifik-fr/resources/supported-events) — catalogue complet interactif des événements
- [Intégration Webhook](/verifik-fr/resources/webhook-integration) — exemple de serveur récepteur
- [Vue d'ensemble des Webhooks](/verifik-fr/resources/webhooks)
