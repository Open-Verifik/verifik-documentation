---
id: metodos-step-up
title: Métodos de Verificación Step-Up
description: Detalle completo de los 5 factores de verificación Step-Up en SmartAccess (passkey, totp, face_liveness, human_id, kyc), payloads exactos, interfaz alojada /step-up/:challengeId y códigos de error
slug: /acceso/metodos-step-up
---

# Métodos de Verificación Step-Up

Cada [desafío Step-Up](/verifik-es/acceso/autenticacion-step-up) define `allowedMethods` (por defecto `["passkey", "totp"]`) entre **5 factores de verificación AAL2 soportados**. Todas las llamadas de finalización apuntan a:

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/complete
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

Límite de velocidad: `10` solicitudes cada `60` segundos por desafío + IP.

---

## Resumen de Factores

| Método | Factor | `amr` Resultante | Reglas de Sujeto y Elegibilidad |
| --- | --- | --- | --- |
| `passkey` | Passkey FIDO2 / WebAuthn | `["hwk", "uv"]` | Verifica una `PasskeyCredential` activa perteneciente estrictamente al `AuthUser` autenticado en el proyecto del desafío |
| `totp` | App Autenticadora RFC 6238 o Código de Recuperación | `["otp"]` o `["rec"]` | Verifica un código TOTP de 6 dígitos (ventana ±30s, anti-repetición atómica por paso) o un código de recuperación único de 8 caracteres |
| `face_liveness` | Prueba de Vida Facial Pasiva + Comparación 1:1 | `["bio", "face"]` | Ejecuta prueba de vida anti-spoofing y comparación facial 1:1 contra la referencia facial registrada del usuario (falla de forma segura si no tiene rostro registrado) |
| `human_id` | Prueba Zero-Knowledge HumanAuthn | `["bio", "zkp"]` | Verifica una prueba HumanID de conocimiento cero registrada + selfie en vivo, cadena/QR de prueba HumanID + selfie en vivo o un `biometricValidationId` reciente (`<= 15` min) con validación de tenant/sujeto y protección atómica contra repetición |
| `kyc` | KYC Gubernamental Verificado | `["kyc", "idv"]` | Confirma un `AppRegistration` de onboarding reciente (`<= 15` min) en estado `COMPLETED` con una `DocumentValidation` `ACTIVE` no reemplazada (o aprobación manual explícita de KYC) acotada al mismo usuario y proyecto, con protección de un solo uso |

---

## 1. `passkey` (Aserción WebAuthn)

Primero solicita opciones de aserción acotadas al usuario para que `allowCredentials` quede estrictamente limitado al usuario autenticado:

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/passkey/options
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

Pasa el `data.options` devuelto (usando siempre `options.rpId` y `options.allowCredentials` entregados por el servidor) a `navigator.credentials.get(...)`, y luego envía:

```json
{
  "method": "passkey",
  "passkeyChallengeId": "RETURNED_PASSKEY_CHALLENGE_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- Ante errores `404` de aserción, la interfaz alojada llama a `PublicKeyCredential.signalUnknownCredential({ rpId: serverRpId, credentialId })` dentro de un `try/catch` para que los navegadores limpien credenciales eliminadas.

---

## 2. `totp` (Código TOTP de 6 Dígitos o Código de Recuperación de 8 Caracteres)

```json
{
  "method": "totp",
  "code": "123456"
}
```

- Acepta un código TOTP de 6 dígitos (`amr: ["otp"]`) o un código de recuperación de un solo uso de 8 caracteres (`amr: ["rec"]`, p. ej. `ABCD-EFGH`).
- Reutilizar un código TOTP dentro de la misma ventana de 30 segundos devuelve `403:totp_code_replayed`; 5 fallos consecutivos activan un bloqueo de 5 minutos (`429:mfa_locked_out`).

---

## 3. `face_liveness` (Selfie en Vivo + Comparación Facial 1:1)

```json
{
  "method": "face_liveness",
  "image": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

*(También acepta `faceBase64` o `selfie`.)*

- Ejecuta detección pasiva de vida (PAD) y comparación facial 1:1 contra la referencia facial registrada del usuario (resuelta desde registros `Person`, `AppRegistration` o `BiometricValidation` dentro del proyecto o proyectos de onboarding vinculados).
- Falla de forma segura con `403:face_not_enrolled` si no existe rostro registrado, `403:liveness_failed` ante detección de ataque de presentación o `403:face_mismatch` si la similitud es inferior al umbral.

---

## 4. `human_id` (HumanAuthn Zero-Knowledge)

Envía cualquiera de los tres modos de prueba HumanID verificados:

### Modo A: HumanID Registrado + Selfie en Vivo

Usa la prueba HumanID cifrada del usuario ya vinculada a su `AuthUser` / `AppRegistration`:

```json
{
  "method": "human_id",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

### Modo B: Cadena o Imagen QR de Prueba HumanID + Selfie en Vivo

```json
{
  "method": "human_id",
  "humanIdToken": "<HUMAN_ID_PROOF_STRING>",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

O envía `"qrImageBase64": "data:image/png;base64,..."` para decodificar la imagen QR de la prueba HumanID en el servidor junto con una selfie en vivo.

> **Selfie Biométrica Obligatoria:** Enviar `humanIdToken` sin una selfie en vivo (`image`, `faceBase64` o `selfie`) se rechaza de forma segura con **`400` (`humanid_proof_requires_biometric`)**.

### Modo C: ID de `BiometricValidation` Reciente (`<= 15` minutos)

```json
{
  "method": "human_id",
  "biometricValidationId": "BIOMETRIC_VALIDATION_ID"
}
```

Todos los modos `human_id` exigen aislamiento de tenant/proyecto, coincidencia de sujeto, vigencia de prueba de 15 minutos y prevención atómica contra repetición de un solo uso (devolviendo `409:step_up_proof_replayed` al reutilizar).

---

## 5. `kyc` (KYC Gubernamental Verificado)

```json
{
  "method": "kyc",
  "documentNumber": "10000001",
  "appRegistrationId": "OPTIONAL_APP_REGISTRATION_ID",
  "documentValidationId": "OPTIONAL_DOCUMENT_VALIDATION_ID"
}
```

- Todos los campos además de `"method": "kyc"` son opcionales.
- Cuando se omiten, Verifik localiza el último `AppRegistration` en estado `COMPLETED` con una `DocumentValidation` `ACTIVE` no reemplazada (o aprobación manual explícita de KYC) en el proyecto o proyectos de onboarding vinculados.
- **Ventana de Vigencia de 15 Minutos y Biometrías Exclusivas de KYC:** La validación KYC subyacente debe haberse completado dentro de los últimos **15 minutos** (los registros más antiguos fallan con `410:kyc_proof_expired`), y solo se aceptan tipos biométricos vinculados a KYC (`validation`, `onboarding`, `oneTimeLink`); las biometrías independientes de `login` no satisfacen `kyc`.
- **Protección Anti-Repetición de Un Solo Uso:** Cada prueba KYC puede satisfacer como máximo un desafío Step-Up; reutilizar el mismo registro KYC devuelve `409:step_up_proof_replayed`.
- Enviar `documentNumber` exige coincidencia exacta sin distinción de mayúsculas contra la `DocumentValidation` verificada (`403:kyc_document_mismatch` si no coincide).
- **Modo Demo (`project.demoMode`):** Cuando `project.demoMode` está activo en producción, los desafíos y pruebas incluyen `sandbox: true` y omiten la comparación facial en vivo y la vigencia KYC. Los backends de producción deben exigir `sandbox !== true`.

---

## Respuesta de Finalización (`200 OK`)

```json
{
  "data": {
    "completed": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "verifiedMethod": "face_liveness",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "proofToken": "<ES256_PROOF_JWT>",
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:06:00.000Z"
  }
}
```

`sandbox: true | false` se devuelve en `complete`, `inspect`, `getChallenge` (`GET /v3/auth/step-up/:id`), `verify` y en los payloads de webhook `auth.step_up_completed` (`sandbox: true` cuando `project.demoMode` está activo).

---

## Interfaz Alojada `/step-up/:challengeId`

Redirige directamente a los usuarios hacia `challengeUrl`:

```text
https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>
```

- **Higiene de Token:** Captura `?token=` al cargar y lo elimina inmediatamente de la URL mediante `history.replaceState` (o usa `localStorage.getItem("accessToken")` como respaldo).
- **Selector Accesible de Métodos:** Renderiza todos los `allowedMethods` en un `role="tablist"` accesible por teclado con indicadores no basados solo en color (`border-block-end`), contraste WCAG AA en modo claro y oscuro, y pistas de elegibilidad `availableForUser`.
- **Cámara en Página, WebAuthn y QR:** Captura por cámara WebRTC integrada (`facingMode: "user"`) con guía ovalada y respaldo de subida de archivo para `face_liveness` / `human_id`, WebAuthn gestionado con `AbortController` para `passkey` y decodificación QR en cliente (`zxing-wasm`) para `human_id`.
- **Redirección / `postMessage`:** Cuando `returnUrl` está configurado, redirige a `<returnUrl>?step_up_proof=<ES256_PROOF_JWT>&challenge_id=<CHALLENGE_ID>` (o responde a ventanas padre mediante `launchStepUp` de `@verifik/access`).

---

## Referencia de Códigos de Error

| HTTP | Código | Causa |
| --- | --- | --- |
| `400` | `invalid_return_url` | `returnUrl` no usa HTTPS (o localhost) o su origen no figura en `redirectUrl` / `oauth.redirectUris` |
| `400` | `missing_face_image` / `invalid_face_image` | Selfie base64 faltante o malformada para `face_liveness` o `human_id` |
| `400` | `missing_human_id_proof` | No hay prueba HumanID registrada ni se envió `humanIdToken`, `qrImageBase64` o `biometricValidationId` |
| `400` | `humanid_proof_requires_biometric` | Se envió `humanIdToken` sin una selfie en vivo (`image`, `faceBase64` o `selfie`) |
| `401` | `end_user_session_required` / `session_invalid` | JWT de `AuthSession` de usuario final faltante, expirado o revocado |
| `403` | `step_up_subject_mismatch` / `step_up_tenant_mismatch` | El usuario o registro de prueba pertenece a otro `AuthUser`, proyecto o cliente |
| `403` | `step_up_method_not_allowed` | El `method` enviado no pertenece a `allowedMethods` del desafío |
| `403` | `invalid_totp_code` / `totp_code_replayed` / `invalid_recovery_code` | Código TOTP o de recuperación inválido o ya utilizado |
| `403` | `face_not_enrolled` / `liveness_failed` / `face_mismatch` | El usuario no tiene rostro registrado, falló la detección de vida PAD o falló la comparación facial 1:1 |
| `403` | `human_id_not_verified` / `human_id_not_validated` | Falló el descifrado de la prueba HumanID o el `BiometricValidation` vinculado no está validado |
| `403` | `kyc_not_completed` / `kyc_not_validated` / `kyc_document_mismatch` | El usuario no tiene un `AppRegistration` `COMPLETED` con `DocumentValidation` `ACTIVE` (o aprobación manual), o `documentNumber` no coincide |
| `403` | `step_up_action_hash_mismatch` / `step_up_action_mismatch` | El token de prueba fue emitido para otro tipo de acción o `actionMetadata` alterado |
| `404` | `step_up_not_found` / `mfa_not_enrolled` / `kyc_record_not_found` | El desafío, factor TOTP o registro KYC no existe |
| `409` | `step_up_already_completed` / `step_up_proof_replayed` | El desafío ya fue completado o el `biometricValidationId` / prueba KYC de un solo uso ya fue consumido |
| `410` | `step_up_expired` / `human_id_proof_expired` / `kyc_proof_expired` | Expiró el TTL del desafío o la prueba HumanID / KYC supera los 15 minutos |
| `429` | `mfa_locked_out` | 5 intentos TOTP fallidos consecutivos activaron un bloqueo de 5 minutos |

---

## Guías Relacionadas

- [API GA de Autenticación Step-Up](/verifik-es/acceso/autenticacion-step-up)
- [Asistente de Configuración en Consola y Playground](/verifik-es/acceso/consola-configuracion-y-playground)
- [SDKs de SmartAccess (`@verifik/access*`)](/verifik-es/acceso/sdks)
