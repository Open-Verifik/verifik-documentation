# Eventos soportados

> Referencia de webhooks con línea de tiempo, tablas y formato HTTP para integraciones Verifik.

> Canonical docs: https://docs.verifik.co/verifik-es/resources/eventos-soportados/
### Descripción general

Aquí se listan los **sufijos** de eventos que Verifik puede emitir. Tu endpoint recibe un **`type`** armado como **`${projectFlow.type}_${sufijo}`** (en Smart Enroll suele ser `onboarding`, p. ej. `onboarding_email_validation_created`).

**English:** [Supported Events](/resources/supported-events).

> **INFO: Cuerpo HTTP**

Cada envío es un **POST** HTTP a la URL del webhook del **ProjectFlow** con JSON:

```json
{
  "type": "onboarding_email_validation_created",
  "object": { }
}
```

- **`type`** — Cadena completa: **`${projectFlow.type}_${sufijo}`** para eventos de flujo, o el nombre exacto de producto para eventos independientes (`document_liveness_completed`, `document_liveness_failed`, `fleet_alert_*`, `smart_batch_*`). Haz match con este valor.
- **`object`** — Copia de la entidad principal. Los **OTP** se eliminan antes del envío.
- **Encabezados** — Cada entrega incluye `X-Verifik-Event`, `X-Verifik-Event-Id`, `X-Verifik-Timestamp`, `X-Verifik-Attempt` y (en webhooks con secreto de firma) `X-Verifik-Signature`.

Si el flujo **no** tiene webhook, el webhook está inactivo o su filtro `events` excluye el tipo de evento, **no** se encola la entrega.

> **TIP: Regla rápida**

Las tablas muestran solo el **`sufijo`**. En logs verás el **`type` con prefijo** (`onboarding_…`, `login_…`, etc.).

### Línea de tiempo típica de onboarding

El orden real depende del proyecto (pasos opcionales, omitir KYC, gateways). El diagrama resume un **camino feliz** habitual y dónde aparecen los eventos principales. Pasos paralelos (email vs teléfono) están simplificados.

```mermaid
flowchart TD
    insert["Usuario inicia registro"] -->|"app_registration_created"| syncForm["sync: signUpForm"]
    syncForm -->|"app_registration_sync_sign_up_form"| emailPhone["OTP email + teléfono"]
    emailPhone -->|"email_validation_* / phone_validation_*"| syncMore["sync: instrucciones / documento / liveness"]
    syncMore -->|"app_registration_sync_*"| doc["Validación de documento"]
    doc -->|"document_liveness_failed"| dlFail["409 Vivacidad Fallida"]
    doc -->|"document_validation_created"| lookup["Consulta fuente"]
    lookup -->|"document_validation_source_lookup"| live["Liveness / biométrico"]
    live -->|"biometric_validation_validated"| face["Comparación facial opcional"]
    face -->|"face_verification_compare"| endSync["sync: end"]
    endSync -->|"app_registration_completed"| done["COMPLETED"]
    endSync -->|"app_registration_needs_manual_verification"| manual["Revisión manual"]
    manual -->|"document_validation_manual_verification_required"| resolve["Resolver + sync end"]
    resolve -->|"app_registration_completed"| done
    skipPath["skipKYC permitido"] -->|"app_registration_completed_without_kyc"| done
```

> **WARNING: Verificación manual vs completado**

Si el registro o el documento está en **`NEEDS_MANUAL_VERIFICATION`**, un **`sync`** con paso `end` puede emitir **`app_registration_needs_manual_verification`** en lugar de **`app_registration_completed`** hasta desbloquear. Más tarde puede llegar **`completed`** tras otra acción (**`sync`** o **`adminOverride`**). El orden real en red puede variar en milisegundos.

---

### Catálogo Interactivo de Eventos (Todos los Pipelines)

Busca y filtra todos los eventos webhook documentados de Verifik en **Plataforma Core (`/v2/webhooks`)**, **SmartAccess Auth (`/v3/auth/webhooks`)** y **Reports B2C (`/v3/reports-b2c/webhooks`)** por nombre de evento, sufijo, descripción o ruta de campo del payload. Haz clic en cualquier fila para abrir el Inspector de Eventos o navegar a su página completa.

| Tipo de evento | Cuándo se dispara | Referencia (.md) |
| --- | --- | --- |
| `onboarding_app_registration_created` | Se dispara inmediatamente cuando se crea una nueva sesión de onboarding SmartEnroll (`AppRegistration`) para un usuario. | [onboarding_app_registration_created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-created.md) |
| `onboarding_app_registration_sync_sign_up_form` | Se dispara cuando el usuario envía el formulario de registro en SmartEnroll vía `sync` mientras el estado permanece en `ONGOING`. | [onboarding_app_registration_sync_sign_up_form](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-sync-sign-up-form.md) |
| `onboarding_app_registration_sync_instructions` | Se dispara cuando el usuario avanza desde la pantalla de instrucciones de captura documental/biométrica vía `sync`. | [onboarding_app_registration_sync_instructions](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-sync-instructions.md) |
| `onboarding_app_registration_sync_document` | Se dispara cuando se sincroniza el paso de captura documental en un registro SmartEnroll en estado `ONGOING`. | [onboarding_app_registration_sync_document](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-sync-document.md) |
| `onboarding_app_registration_sync_liveness` | Se dispara cuando se sincroniza el paso biométrico de prueba de vida en un registro SmartEnroll en curso. | [onboarding_app_registration_sync_liveness](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-sync-liveness.md) |
| `onboarding_app_registration_completed` | Evento terminal exitoso emitido cuando todas las validaciones de SmartEnroll se cumplen (vía `sync` `end` o `adminOverride`) y el estado pasa a `COMPLETED`. | [onboarding_app_registration_completed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-completed.md) |
| `onboarding_app_registration_needs_manual_verification` | Se dispara cuando `sync` `end` detecta bloqueos sin resolver (como revisión manual de documento o nombre), dejando el registro en `NEEDS_MANUAL_VERIFICATION`. | [onboarding_app_registration_needs_manual_verification](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-needs-manual-verification.md) |
| `onboarding_app_registration_completed_without_kyc` | Evento terminal disparado cuando el usuario toma la ruta `skipKYC` en un ProjectFlow que permite explícitamente omitir la verificación KYC. | [onboarding_app_registration_completed_without_kyc](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-completed-without-kyc.md) |
| `onboarding_app_registration_failed` | Evento terminal de fallo emitido cuando SmartEnroll pasa a `FAILED` por evaluación de completitud en `sync` `end` o rechazo mediante `adminOverride`. | [onboarding_app_registration_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-failed.md) |
| `onboarding_app_registration_person_already_set` | Se dispara cuando un paso biométrico o de liveness intenta vincular una `Person` a un `AppRegistration` que ya tiene una `Person` asignada. | [onboarding_app_registration_person_already_set](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-app-registration-person-already-set.md) |
| `onboarding_verification_session_updated` | Se dispara cada vez que la sesión de verificación vinculada a un ProjectFlow de SmartEnroll cambia de estado o actualiza metadatos de completitud. | [onboarding_verification_session_updated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-verification-session-updated.md) |
| `onboarding_email_validation_created` | Se dispara cuando Verifik crea un registro `EmailValidation` y envía el primer correo con código OTP. | [onboarding_email_validation_created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-created.md) |
| `onboarding_email_validation_resend` | Se dispara cuando el usuario solicita reenviar el OTP por correo mientras la validación previa sigue vigente. | [onboarding_email_validation_resend](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-resend.md) |
| `onboarding_email_validation_validated` | Se dispara cuando el usuario ingresa el OTP correcto por correo (o código demo válido) y se confirma la propiedad del email. | [onboarding_email_validation_validated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-validated.md) |
| `onboarding_email_validation_otp_incorect` | Se dispara cuando el usuario ingresa un código OTP por correo incorrecto. Respeta la ortografía exacta de la API con una sola `r`: `incorect`. | [onboarding_email_validation_otp_incorect](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-otp-incorect.md) |
| `onboarding_email_validation_failed` | Se dispara cuando `EmailValidation` pasa a estado `failed` (por ejemplo tras agotar intentos o fallo de entrega de correo). | [onboarding_email_validation_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-failed.md) |
| `onboarding_email_validation_expired` | Se dispara cuando la sesión de OTP por correo expira (~10 minutos) antes de que el usuario ingrese el código correcto. | [onboarding_email_validation_expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-email-validation-expired.md) |
| `onboarding_phone_validation_created` | Se dispara cuando Verifik crea una sesión `PhoneValidation` y envía el primer código OTP por SMS o WhatsApp. | [onboarding_phone_validation_created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-created.md) |
| `onboarding_phone_validation_resend` | Se dispara cuando se reenvía un OTP telefónico por SMS o WhatsApp sobre la misma sesión `PhoneValidation` pendiente. | [onboarding_phone_validation_resend](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-resend.md) |
| `onboarding_phone_validation_validated` | Se dispara cuando el usuario ingresa el OTP correcto por SMS o WhatsApp y se confirma la propiedad del teléfono. | [onboarding_phone_validation_validated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-validated.md) |
| `onboarding_phone_validation_otp_incorect` | Se dispara cuando el usuario ingresa un código OTP telefónico erróneo. Respeta la ortografía exacta de la API con una sola `r` (`incorect`). | [onboarding_phone_validation_otp_incorect](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-otp-incorect.md) |
| `onboarding_phone_validation_failed` | Se dispara cuando `PhoneValidation` pasa a `failed` por límite de intentos fallidos o fallo de entrega SMS/WhatsApp. | [onboarding_phone_validation_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-failed.md) |
| `onboarding_phone_validation_expired` | Se dispara cuando la sesión de OTP telefónico expira antes de que el usuario ingrese el código correcto. | [onboarding_phone_validation_expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-phone-validation-expired.md) |
| `onboarding_document_liveness_failed` | Se dispara cuando la Vivacidad de Documentos del Paso 2 de SmartEnroll detecta una falsificación (pantalla, copia impresa, cambio de foto o edición digital) ANTES de devolver HTTP 409. | [onboarding_document_liveness_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-liveness-failed.md) |
| `onboarding_document_validation_created` | Se dispara al iniciar una nueva validación documental en SmartEnroll (e incluye el resumen `documentLiveness` cuando la vivacidad del Paso 2 fue aprobada). | [onboarding_document_validation_created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-created.md) |
| `onboarding_document_validation_source_lookup` | Se dispara cuando Verifik finaliza la validación cruzada del documento extraído contra la fuente oficial. | [onboarding_document_validation_source_lookup](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-source-lookup.md) |
| `onboarding_document_validation_data_source_error` | Se dispara cuando la fuente oficial devuelve datos vacíos/inválidos, un documento no soportado o discrepancia de nombre. | [onboarding_document_validation_data_source_error](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-data-source-error.md) |
| `onboarding_document_validation_manual_name_reviewed` | Se dispara cuando un operador resuelve la revisión manual de coincidencia de nombre mediante `PUT /v2/document-validations/:id/manual-name-review`. | [onboarding_document_validation_manual_name_reviewed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-manual-name-reviewed.md) |
| `onboarding_document_validation_manual_verification_required` | Se dispara cuando una validación documental pasa a revisión manual de cumplimiento, bloqueando el paso automático a `COMPLETED`. | [onboarding_document_validation_manual_verification_required](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-document-validation-manual-verification-required.md) |
| `document_liveness_completed` | Evento de producto (sin prefijo de flujo) emitido cuando `POST /v2/document-liveness` o una re-ejecución SmartScan confirma que el documento es auténtico (`isLive: true`). | [document_liveness_completed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/document-liveness-completed.md) |
| `document_liveness_failed` | Evento de producto (sin prefijo de flujo) emitido cuando `POST /v2/document-liveness` o una re-ejecución SmartScan detecta un documento falsificado o manipulado (`isLive: false`). | [document_liveness_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/document-liveness-failed.md) |
| `onboarding_biometric_validation_new` | Se dispara cuando se crea una nueva `BiometricValidation` con estado `new` (patrón dinámico `biometric_validation_{status}`). | [onboarding_biometric_validation_new](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-new.md) |
| `onboarding_biometric_validation_validated` | Se dispara cuando la prueba de vida facial pasiva aprueba y supera el umbral mínimo de liveness del proyecto. | [onboarding_biometric_validation_validated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-validated.md) |
| `onboarding_biometric_validation_failed` | Se dispara cuando una `BiometricValidation` pasa a estado `failed` (patrón dinámico `biometric_validation_{status}`). | [onboarding_biometric_validation_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-failed.md) |
| `onboarding_biometric_validation_created_person` | Se dispara cuando una validación biométrica enrola el rostro del usuario en una `Collection` de Verifik y crea un nuevo registro `Person`. | [onboarding_biometric_validation_created_person](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-created-person.md) |
| `onboarding_biometric_validation_liveness_failed` | Se dispara cuando la prueba de vida facial pasiva rechaza explícitamente la selfie por sospecha de suplantación o captura no viva. | [onboarding_biometric_validation_liveness_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometric-validation-liveness-failed.md) |
| `onboarding_biometrics_liveness_score_not_acceptable` | Se dispara cuando el puntaje de prueba de vida facial resulta inferior al umbral mínimo configurado en el `ProjectFlow` (`livenessMinScore`). | [onboarding_biometrics_liveness_score_not_acceptable](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-biometrics-liveness-score-not-acceptable.md) |
| `onboarding_face_verification_compare` | Se dispara cuando finaliza la comparación facial 1:1 entre la selfie en vivo y el retrato del documento, incluyendo `compareResult`. | [onboarding_face_verification_compare](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-face-verification-compare.md) |
| `onboarding_information_validation_background_check` | Se dispara cuando finalizan las consultas automatizadas de antecedentes, listas restrictivas o penales vinculadas a un flujo de onboarding. | [onboarding_information_validation_background_check](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-information-validation-background-check.md) |
| `onboarding_information_validation_updated` | Se dispara cuando la información de identidad normalizada se sincroniza o actualiza en `InformationValidation` desde flujos documentales. | [onboarding_information_validation_updated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/onboarding-information-validation-updated.md) |
| `fleet_alert_soat_expiring` | Se dispara cuando el seguro obligatorio SOAT de un vehículo monitoreado entra en la ventana de aviso de vencimiento. | [fleet_alert_soat_expiring](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-soat-expiring.md) |
| `fleet_alert_soat_expired` | Se dispara cuando la póliza SOAT de un vehículo monitoreado ya se encuentra vencida. | [fleet_alert_soat_expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-soat-expired.md) |
| `fleet_alert_rtm_expiring` | Se dispara cuando la revisión técnico-mecánica (RTM) de un vehículo entra en la ventana de aviso. | [fleet_alert_rtm_expiring](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-rtm-expiring.md) |
| `fleet_alert_rtm_expired` | Se dispara cuando la revisión técnico-mecánica (RTM) de un vehículo monitoreado ya venció. | [fleet_alert_rtm_expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-rtm-expired.md) |
| `fleet_alert_new_comparendo` | Se dispara cuando se detecta una nueva multa o comparendo de tránsito para una placa o conductor monitoreado. | [fleet_alert_new_comparendo](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-new-comparendo.md) |
| `fleet_alert_fine_amount_changed` | Se dispara cuando cambia el saldo o monto de un comparendo existente (p. ej. intereses moratorios o abonos). | [fleet_alert_fine_amount_changed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-fine-amount-changed.md) |
| `fleet_alert_ownership_changed` | Se dispara cuando la fuente oficial reporta un cambio en el propietario registrado de un vehículo monitoreado. | [fleet_alert_ownership_changed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-ownership-changed.md) |
| `fleet_alert_new_claim` | Se dispara cuando aparece un nuevo registro de siniestro o reclamación de seguro para una placa monitoreada. | [fleet_alert_new_claim](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-new-claim.md) |
| `fleet_alert_license_expiring` | Se dispara cuando la licencia de un conductor monitoreado entra en la ventana de aviso de vencimiento. | [fleet_alert_license_expiring](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-license-expiring.md) |
| `fleet_alert_license_expired` | Se dispara cuando la licencia de un conductor monitoreado ya venció o su estado dejó de ser válido. | [fleet_alert_license_expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-license-expired.md) |
| `fleet_alert_new_driver_fine` | Se dispara cuando aparece una nueva multa de tránsito para el documento de un conductor monitoreado. Las multas encontradas en la primera consulta no lo disparan. | [fleet_alert_new_driver_fine](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-new-driver-fine.md) |
| `fleet_alert_driver_fine_amount_changed` | Se dispara cuando cambia el valor de una multa ya conocida de un conductor monitoreado, hacia arriba o hacia abajo. | [fleet_alert_driver_fine_amount_changed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-driver-fine-amount-changed.md) |
| `fleet_alert_check_failed` | Se dispara cuando una consulta programada de SmartFleet a la fuente oficial no pudo completarse tras los reintentos. | [fleet_alert_check_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-check-failed.md) |
| `fleet_alert_custom` | Se dispara cuando una regla de monitoreo personalizada o sin clasificar de SmartFleet se cumple. | [fleet_alert_custom](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/fleet-alert-custom.md) |
| `smart_batch_report_generated` | Se dispara cuando termina el renderizado PDF de un SmartReport (`status: "generated"`), incluyendo rutas de descarga y `verificationScore` opcional. | [smart_batch_report_generated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/smart-batch-report-generated.md) |
| `smart_batch_report_generation_failed` | Se dispara cuando falla el renderizado PDF de un SmartReport (`status: "failed"`), incluyendo el detalle en `object.error`. | [smart_batch_report_generation_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/smart-batch-report-generation-failed.md) |
| `smart_batch_report_sent` | Se dispara cuando el envío por correo electrónico del PDF de un SmartReport finaliza con éxito (`status: "sent"`). | [smart_batch_report_sent](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/smart-batch-report-sent.md) |
| `smart_batch_report_delivery_failed` | Se dispara cuando el envío por correo de un SmartReport falla o rebota (`status: "failed"`). | [smart_batch_report_delivery_failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/smart-batch-report-delivery-failed.md) |
| `smart_batch_batch_completed` | Se dispara una vez cuando todas las filas de un `SmartBatch` alcanzan estado terminal (`completed` o `failed`), incluyendo estadísticas y créditos consumidos. | [smart_batch_batch_completed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/smart-batch-batch-completed.md) |
| `smart_batch_row_completed` | Se dispara en modo fila por fila cuando una fila individual de un lote alcanza estado terminal (`completed`, `failed` o `partial`). | [smart_batch_row_completed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/smart-batch-row-completed.md) |
| `order.created` | Se dispara cuando se crea una nueva orden de reporte Reports B2C desde la tienda o la API de revendedor. | [order.created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-created.md) |
| `order.paid` | Se dispara cuando el pago (o redención de crédito de paquete prepago) se confirma para una orden Reports B2C. | [order.paid](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-paid.md) |
| `order.running` | Se dispara cuando Verifik inicia las consultas a fuentes oficiales para los módulos de una orden Reports B2C. | [order.running](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-running.md) |
| `order.completed` | Evento terminal exitoso emitido cuando todos los módulos de una orden Reports B2C finalizan correctamente. | [order.completed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-completed.md) |
| `order.partial` | Se dispara cuando un reporte finaliza con resultados parciales porque una o más fuentes oficiales secundarias no respondieron. | [order.partial](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-partial.md) |
| `order.updated` | Se dispara cuando se actualizan los metadatos, módulos refrescados o estado de una orden Reports B2C existente. | [order.updated](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-updated.md) |
| `order.failed` | Evento terminal de fallo emitido cuando falla la generación del reporte en fuentes oficiales requeridas. | [order.failed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-failed.md) |
| `order.refunded` | Evento terminal emitido cuando se reembolsa el pago de una orden Reports B2C o se revierte el crédito del paquete. | [order.refunded](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-refunded.md) |
| `order.expired` | Evento terminal emitido cuando una orden Reports B2C impaga o abandonada expira antes de completarse. | [order.expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-expired.md) |
| `order.pdf_exported` | Se dispara cuando finaliza la generación del archivo PDF descargable de una orden Reports B2C. | [order.pdf_exported](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-pdf-exported.md) |
| `order.share_link_created` | Se dispara cuando se crea un enlace compartible con token para una orden de reporte Reports B2C. | [order.share_link_created](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-share-link-created.md) |
| `order.share_link_revoked` | Se dispara cuando se revoca un enlace compartible previamente emitido para una orden Reports B2C. | [order.share_link_revoked](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-order-share-link-revoked.md) |
| `pack_order.paid` | Se dispara cuando se completa la compra de un paquete prepago de reportes y se acreditan los créditos al cliente. | [pack_order.paid](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-pack-order-paid.md) |
| `pack_order.expired` | Se dispara cuando expira la orden de compra de un paquete prepago antes de recibir pago. | [pack_order.expired](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-pack-order-expired.md) |
| `webhook.test` | Entrega sintética firmada emitida por `POST /v3/reports-b2c/webhooks/:id/test` para validar conectividad y firma HMAC-SHA256 sobre JSON canónico. | [webhook.test](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/reports-b2c-webhook-test.md) |
| `auth.login.succeeded` | Se dispara cada vez que un usuario final completa la autenticación en SmartAccess y se emiten una `AuthSession` y un JWT de acceso. | [auth.login.succeeded](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-login-succeeded.md) |
| `auth.session.revoked` | Se dispara cuando una `AuthSession` individual o todas las sesiones activas de un usuario son revocadas por el usuario o un operador. | [auth.session.revoked](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-session-revoked.md) |
| `auth.user.blocked` | Se dispara cuando un operador bloquea a un `AuthUser`, revocando de inmediato todas sus sesiones activas y enlaces mágicos. | [auth.user.blocked](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-user-blocked.md) |
| `auth.user.unblocked` | Se dispara cuando un operador restaura a estado `active` un `AuthUser` previamente bloqueado. | [auth.user.unblocked](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-user-unblocked.md) |
| `auth.user.erased` | Evento terminal de cumplimiento emitido cuando un operador elimina permanentemente un `AuthUser` junto con sus sesiones, passkeys, factores MFA y tokens. | [auth.user.erased](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-user-erased.md) |
| `auth.passkey.registered` | Se dispara cuando un usuario final registra una nueva credencial Passkey FIDO2 / WebAuthn en su cuenta SmartAccess. | [auth.passkey.registered](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-passkey-registered.md) |
| `auth.passkey.revoked` | Se dispara cuando una credencial passkey FIDO2 es eliminada o revocada por el usuario o un operador. | [auth.passkey.revoked](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-passkey-revoked.md) |
| `auth.mfa.enrolled` | Se dispara cuando un usuario final confirma el enrolamiento de una app autenticadora TOTP para MFA. | [auth.mfa.enrolled](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-mfa-enrolled.md) |
| `auth.mfa.reset` | Se dispara cuando un operador restablece los factores MFA de un usuario (por ejemplo durante una recuperación de cuenta). | [auth.mfa.reset](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-mfa-reset.md) |
| `auth.account_locked` | Se dispara cuando el Escudo de Riesgo de SmartAccess o múltiples intentos OTP fallidos bloquean temporalmente una cuenta. | [auth.account_locked](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-account-locked.md) |
| `auth.new_device` | Se dispara cuando se detecta un inicio de sesión exitoso desde una huella de dispositivo o navegador nunca antes visto. | [auth.new_device](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-new-device.md) |
| `auth.step_up_completed` | Se dispara cuando un usuario final completa un desafío Step-Up AAL2 vinculado a una acción (incluye `sandbox: true \| false`). | [auth.step_up_completed](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-step-up-completed.md) |
| `auth.webhook.test` | Evento sintético firmado enviado por `POST /v3/auth/webhooks/:projectFlowId/test` para validar conectividad y verificación HMAC-SHA256. | [auth.webhook.test](https://docs.verifik.co/verifik-es/resources/webhooks/eventos/auth-webhook-test.md) |

---

### Ejemplos de `type` completos

#### Onboarding (Smart Enroll)

| Sufijo (de las tablas) | Ejemplo de `type` completo |
| --- | --- |
| `email_validation_created` | `onboarding_email_validation_created` |
| `app_registration_sync_sign_up_form` | `onboarding_app_registration_sync_sign_up_form` |
| `app_registration_completed` | `onboarding_app_registration_completed` |

#### Flujos login

Si `projectFlow.type` es **`login`**, el mismo sufijo es p. ej. `login_email_validation_created`.

### Páginas relacionadas

- [Webhooks de Smart Enroll (KYC)](/verifik-es/resources/smart-enroll-kyc-webhooks)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Integración de Webhooks](/verifik-es/resources/integracion-webhook)
- [Webhooks (descripción general)](/verifik-es/resources/webhooks)
