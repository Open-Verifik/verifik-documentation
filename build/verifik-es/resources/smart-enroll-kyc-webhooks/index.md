# Webhooks de Smart Enroll (KYC)

> Línea de tiempo y tipos de webhook para flujos de onboarding Smart Enroll, incluida verificación manual y finalización.

> Canonical docs: https://docs.verifik.co/verifik-es/resources/smart-enroll-kyc-webhooks/
### Descripción general

Smart Enroll (onboarding) usa el **webhook** vinculado al **ProjectFlow**. Si el flujo tiene un webhook activo, Verifik encola el envío de eventos del ciclo de vida del registro, OTP por email y teléfono, documentos, biometría y módulos relacionados.

El catálogo completo está en [Eventos soportados](/verifik-es/resources/eventos-soportados). Esta página resume el **orden típico en Smart Enroll**, la **forma del payload** y el comportamiento **verificación manual vs. completado**.

**Also available:** [English version](/resources/smart-enroll-kyc-webhooks).

> **INFO: Forma del payload**

Cada envío es JSON con un **`type`** y un **`object`** de primer nivel:

```json
{
  "type": "onboarding_app_registration_completed",
  "object": { }
}
```

- **`type`** = `${projectFlow.type}_${sufijo}` — en Smart Enroll el prefijo siempre es **`onboarding`**.
- **`object`** = copia de la entidad principal (`appRegistration`, `emailValidation`, `documentValidation`, etc.). Los **OTP se eliminan** del payload.
- Los eventos `app_registration_*` generados por **sync** incluyen la referencia `webhook` cuando el flujo la tiene configurada.

Tu integración debe tolerar campos opcionales nuevos.

> **TIP: Reglas de nombre de evento**

| Patrón | Forma del sufijo | Ejemplo |
| --- | --- | --- |
| **Sync** con estado **`ONGOING`** | `app_registration_sync_<paso>` (snake_case) | `app_registration_sync_sign_up_form` |
| **Sync** cuando **cambia** el estado (`end`, `skipKYC`) | `app_registration_<estado>` | `app_registration_completed` |
| **Admin override** (auth de staff) | `app_registration_<nuevo_estado>` | `app_registration_completed` |
| **Email / Teléfono** OTP | `email_validation_<acción>` o `phone_validation_<acción>` | `email_validation_validated` |

Todos los sufijos se convierten en `type` completo con el prefijo `onboarding_`, p. ej. `onboarding_email_validation_created`. Compara siempre el **type completo** en tu código.

---

### Línea de tiempo de Smart Enroll

El orden varía según el proyecto (pasos opcionales, omitir KYC, gateways). El diagrama muestra un **camino feliz** frecuente y dónde se emiten los eventos principales.

```mermaid
flowchart TD
    start["Usuario abre enlace"] -->|"app_registration_created"| form["Formulario de registro"]
    form -->|"app_registration_sync_sign_up_form"| otp["OTP email + teléfono"]
    otp -->|"email_validation_created\nphone_validation_created"| otpDone["OTP validado"]
    otpDone -->|"email_validation_validated\nphone_validation_validated"| instructions["Instrucciones"]
    instructions -->|"app_registration_sync_instructions"| doc["Escaneo de documento"]
    doc -->|"document_liveness_failed"| dlReject["409 Vivacidad Fallida"]
    doc -->|"document_validation_created (+ documentLiveness)"| source["Consulta a fuente oficial"]
    source -->|"document_validation_source_lookup"| liveness["Liveness / biométrico"]
    liveness -->|"biometric_validation_validated"| face["Comparación facial"]
    face -->|"face_verification_compare"| syncEnd["sync: end"]
    syncEnd -->|"app_registration_completed"| done["COMPLETED"]
    syncEnd -->|"app_registration_needs_manual_verification"| manual["Revisión manual"]
    manual -->|"resolver bloqueos"| syncEnd
    skipPath["Ruta omitir KYC"] -->|"app_registration_completed_without_kyc"| done
```

---

### Eventos del ciclo de vida en orden

La tabla interactiva lista los eventos de Smart Enroll en el **orden típico** en que se emiten. Haz clic en cualquier fila para inspeccionar su payload JSON exacto, encabezados HTTP, referencia de campos, reglas de entrega/reintento y código receptor listo para copiar.

| # | Tipo de evento | Cuándo se dispara | Referencia (.md) |
| --- | --- | --- | --- |
| 1 | `onboarding_app_registration_created` | Se dispara inmediatamente cuando se crea una nueva sesión de onboarding SmartEnroll (`AppRegistration`) para un usuario. | [onboarding_app_registration_created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-created.md) |
| 2 | `onboarding_app_registration_sync_sign_up_form` | Se dispara cuando el usuario envía el formulario de registro en SmartEnroll vía `sync` mientras el estado permanece en `ONGOING`. | [onboarding_app_registration_sync_sign_up_form](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-sync-sign-up-form.md) |
| 3 | `onboarding_email_validation_created` | Se dispara cuando Verifik crea un registro `EmailValidation` y envía el primer correo con código OTP. | [onboarding_email_validation_created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-created.md) |
| 3a | `onboarding_email_validation_resend` | Se dispara cuando el usuario solicita reenviar el OTP por correo mientras la validación previa sigue vigente. | [onboarding_email_validation_resend](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-resend.md) |
| 3b | `onboarding_email_validation_validated` | Se dispara cuando el usuario ingresa el OTP correcto por correo (o código demo válido) y se confirma la propiedad del email. | [onboarding_email_validation_validated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-validated.md) |
| 3c | `onboarding_email_validation_otp_incorect` | Se dispara cuando el usuario ingresa un código OTP por correo incorrecto. Respeta la ortografía exacta de la API con una sola `r`: `incorect`. | [onboarding_email_validation_otp_incorect](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-otp-incorect.md) |
| 3d | `onboarding_email_validation_failed` | Se dispara cuando `EmailValidation` pasa a estado `failed` (por ejemplo tras agotar intentos o fallo de entrega de correo). | [onboarding_email_validation_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-failed.md) |
| 3e | `onboarding_email_validation_expired` | Se dispara cuando la sesión de OTP por correo expira (~10 minutos) antes de que el usuario ingrese el código correcto. | [onboarding_email_validation_expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-expired.md) |
| 4 | `onboarding_phone_validation_created` | Se dispara cuando Verifik crea una sesión `PhoneValidation` y envía el primer código OTP por SMS o WhatsApp. | [onboarding_phone_validation_created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-created.md) |
| 4a | `onboarding_phone_validation_resend` | Se dispara cuando se reenvía un OTP telefónico por SMS o WhatsApp sobre la misma sesión `PhoneValidation` pendiente. | [onboarding_phone_validation_resend](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-resend.md) |
| 4b | `onboarding_phone_validation_validated` | Se dispara cuando el usuario ingresa el OTP correcto por SMS o WhatsApp y se confirma la propiedad del teléfono. | [onboarding_phone_validation_validated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-validated.md) |
| 4c | `onboarding_phone_validation_otp_incorect` | Se dispara cuando el usuario ingresa un código OTP telefónico erróneo. Respeta la ortografía exacta de la API con una sola `r` (`incorect`). | [onboarding_phone_validation_otp_incorect](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-otp-incorect.md) |
| 4d | `onboarding_phone_validation_failed` | Se dispara cuando `PhoneValidation` pasa a `failed` por límite de intentos fallidos o fallo de entrega SMS/WhatsApp. | [onboarding_phone_validation_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-failed.md) |
| 4e | `onboarding_phone_validation_expired` | Se dispara cuando la sesión de OTP telefónico expira antes de que el usuario ingrese el código correcto. | [onboarding_phone_validation_expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-expired.md) |
| 5 | `onboarding_app_registration_sync_instructions` | Se dispara cuando el usuario avanza desde la pantalla de instrucciones de captura documental/biométrica vía `sync`. | [onboarding_app_registration_sync_instructions](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-sync-instructions.md) |
| 5a | `onboarding_document_liveness_failed` | Se dispara cuando la Vivacidad de Documentos del Paso 2 de SmartEnroll detecta una falsificación (pantalla, copia impresa, cambio de foto o edición digital) ANTES de devolver HTTP 409. | [onboarding_document_liveness_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-liveness-failed.md) |
| 5b | `onboarding_app_registration_sync_document` | Se dispara cuando se sincroniza el paso de captura documental en un registro SmartEnroll en estado `ONGOING`. | [onboarding_app_registration_sync_document](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-sync-document.md) |
| 6 | `onboarding_document_validation_created` | Se dispara al iniciar una nueva validación documental en SmartEnroll (e incluye el resumen `documentLiveness` cuando la vivacidad del Paso 2 fue aprobada). | [onboarding_document_validation_created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-created.md) |
| 7 | `onboarding_document_validation_source_lookup` | Se dispara cuando Verifik finaliza la validación cruzada del documento extraído contra la fuente oficial. | [onboarding_document_validation_source_lookup](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-source-lookup.md) |
| 7a | `onboarding_document_validation_data_source_error` | Se dispara cuando la fuente oficial devuelve datos vacíos/inválidos, un documento no soportado o discrepancia de nombre. | [onboarding_document_validation_data_source_error](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-data-source-error.md) |
| 7b | `onboarding_document_validation_manual_name_reviewed` | Se dispara cuando un operador resuelve la revisión manual de coincidencia de nombre mediante `PUT /v2/document-validations/:id/manual-name-review`. | [onboarding_document_validation_manual_name_reviewed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-manual-name-reviewed.md) |
| 7c | `onboarding_app_registration_sync_liveness` | Se dispara cuando se sincroniza el paso biométrico de prueba de vida en un registro SmartEnroll en curso. | [onboarding_app_registration_sync_liveness](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-sync-liveness.md) |
| 8 | `onboarding_biometric_validation_new` | Se dispara cuando se crea una nueva `BiometricValidation` con estado `new` (patrón dinámico `biometric_validation_{status}`). | [onboarding_biometric_validation_new](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-new.md) |
| 8 | `onboarding_biometric_validation_validated` | Se dispara cuando la prueba de vida facial pasiva aprueba y supera el umbral mínimo de liveness del proyecto. | [onboarding_biometric_validation_validated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-validated.md) |
| 8a | `onboarding_biometric_validation_failed` | Se dispara cuando una `BiometricValidation` pasa a estado `failed` (patrón dinámico `biometric_validation_{status}`). | [onboarding_biometric_validation_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-failed.md) |
| 8a | `onboarding_biometric_validation_liveness_failed` | Se dispara cuando la prueba de vida facial pasiva rechaza explícitamente la selfie por sospecha de suplantación o captura no viva. | [onboarding_biometric_validation_liveness_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-liveness-failed.md) |
| 8b | `onboarding_biometrics_liveness_score_not_acceptable` | Se dispara cuando el puntaje de prueba de vida facial resulta inferior al umbral mínimo configurado en el `ProjectFlow` (`livenessMinScore`). | [onboarding_biometrics_liveness_score_not_acceptable](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometrics-liveness-score-not-acceptable.md) |
| 8c | `onboarding_app_registration_person_already_set` | Se dispara cuando un paso biométrico o de liveness intenta vincular una `Person` a un `AppRegistration` que ya tiene una `Person` asignada. | [onboarding_app_registration_person_already_set](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-person-already-set.md) |
| 8d | `onboarding_biometric_validation_created_person` | Se dispara cuando una validación biométrica enrola el rostro del usuario en una `Collection` de Verifik y crea un nuevo registro `Person`. | [onboarding_biometric_validation_created_person](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-created-person.md) |
| 9 | `onboarding_face_verification_compare` | Se dispara cuando finaliza la comparación facial 1:1 entre la selfie en vivo y el retrato del documento, incluyendo `compareResult`. | [onboarding_face_verification_compare](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-face-verification-compare.md) |
| 9a | `onboarding_information_validation_background_check` | Se dispara cuando finalizan las consultas automatizadas de antecedentes, listas restrictivas o penales vinculadas a un flujo de onboarding. | [onboarding_information_validation_background_check](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-information-validation-background-check.md) |
| 9b | `onboarding_information_validation_updated` | Se dispara cuando la información de identidad normalizada se sincroniza o actualiza en `InformationValidation` desde flujos documentales. | [onboarding_information_validation_updated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-information-validation-updated.md) |
| 10 | `onboarding_document_validation_manual_verification_required` | Se dispara cuando una validación documental pasa a revisión manual de cumplimiento, bloqueando el paso automático a `COMPLETED`. | [onboarding_document_validation_manual_verification_required](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-manual-verification-required.md) |
| 10a | `onboarding_verification_session_updated` | Se dispara cada vez que la sesión de verificación vinculada a un ProjectFlow de SmartEnroll cambia de estado o actualiza metadatos de completitud. | [onboarding_verification_session_updated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-verification-session-updated.md) |
| 11 | `onboarding_app_registration_completed` | Evento terminal exitoso emitido cuando todas las validaciones de SmartEnroll se cumplen (vía `sync` `end` o `adminOverride`) y el estado pasa a `COMPLETED`. | [onboarding_app_registration_completed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-completed.md) |
| 11 | `onboarding_app_registration_completed_without_kyc` | Evento terminal disparado cuando el usuario toma la ruta `skipKYC` en un ProjectFlow que permite explícitamente omitir la verificación KYC. | [onboarding_app_registration_completed_without_kyc](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-completed-without-kyc.md) |
| 11 | `onboarding_app_registration_failed` | Evento terminal de fallo emitido cuando SmartEnroll pasa a `FAILED` por evaluación de completitud en `sync` `end` o rechazo mediante `adminOverride`. | [onboarding_app_registration_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-failed.md) |
| 11 | `onboarding_app_registration_needs_manual_verification` | Se dispara cuando `sync` `end` detecta bloqueos sin resolver (como revisión manual de documento o nombre), dejando el registro en `NEEDS_MANUAL_VERIFICATION`. | [onboarding_app_registration_needs_manual_verification](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-needs-manual-verification.md) |

---

### Verificación manual vs. `COMPLETED`

> **WARNING: Comportamiento clave**

- **`NEEDS_MANUAL_VERIFICATION`** significa que el registro está **bloqueado** y no puede completarse hasta que ops resuelva las revisiones pendientes (p. ej. verificación manual de documento).
- No asumas que cada **`sync` `end`** con `status: "COMPLETED"` en la petición producirá `app_registration_completed`. El servidor fija el estado según **completitud y reglas del flujo** y puede emitir `app_registration_needs_manual_verification` en su lugar.
- Tras resolver los bloqueos, un **sync** o **adminOverride** posterior puede llevar el registro a `COMPLETED` y emitir `app_registration_completed`.
- El orden real en red puede variar en milisegundos — diseña para idempotencia.

---

### Recursos relacionados

- [Eventos soportados](/verifik-es/resources/eventos-soportados) — catálogo completo con tablas de referencia
- [Integración de Webhooks](/verifik-es/resources/integracion-webhook) — servidor receptor de ejemplo
- [Webhooks (descripción general)](/verifik-es/resources/webhooks)
- [Supported Events (EN)](/resources/supported-events)
