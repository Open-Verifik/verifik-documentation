---
id: autenticacion-step-up
title: API GA de Autenticación Step-Up
description: Protege acciones de alto riesgo (transferencias, pagos, cambios de rol) con desafíos AAL2 fail-closed en 5 factores (Passkey, TOTP, Face Liveness, HumanID, Gov KYC) y tokens de prueba JWKS ES256
slug: /acceso/autenticacion-step-up
---

# API GA de Autenticación Step-Up

La **API de Autenticación Step-Up** permite que cualquier backend —incluso aplicaciones que no usan SmartAccess para el inicio de sesión principal— proteja acciones sensibles (transferencias bancarias, aprobación de pagos, cambio de correo o eliminación de cuenta) detrás de un **desafío criptográfico fail-closed** vinculado al payload exacto de la acción.

---

## Cómo Funciona Step-Up Vinculado a la Acción

1. Tu backend llama a `POST /v3/auth/step-up` con `actionType` y `actionMetadata` (por ejemplo `{ "amount": 2500, "currency": "USD", "beneficiary": "acct_99" }`).
2. Verifik calcula un **`actionHash`** SHA-256 determinístico sobre `{ actionType, actionMetadata }` canónico y devuelve un `challengeId` de vida corta (`60`–`900` segundos, por defecto `300`) y la URL alojada `challengeUrl` (`https://access.verifik.co/step-up/:challengeId`).
3. El usuario final completa la verificación en la interfaz alojada (o desde tu cliente personalizado) usando uno de los **5 factores Step-Up soportados**: `passkey`, `totp`, `face_liveness`, `human_id` o `kyc`.
4. Verifik transiciona atómicamente el desafío de `pending` a `completed` (previniendo doble emisión por concurrencia y repetición de pruebas), emite un **JWT de Prueba Step-Up ES256 de 5 minutos** (`typ: "verifik.step_up+jwt"`, firmado con la clave rotativa publicada en `/.well-known/jwks.json`) y envía un webhook firmado **`auth.step_up_completed`**.
5. Si se configuró un `returnUrl` válido, la interfaz alojada redirige a `<returnUrl>?step_up_proof=<JWT>&challenge_id=<CHALLENGE_ID>`. Tu backend verifica el `proofToken` sin conexión mediante JWKS o usando `POST /v3/auth/step-up/verify` — confirmando la firma criptográfica, `expectedSub` y que `action_hash` coincida exactamente con la transacción ejecutada.

---

## Endpoints

| Endpoint | Método | Auth | Propósito |
| --- | --- | --- | --- |
| `/v3/auth/step-up` | `POST` | JWT de Operador (`smartAccess:update`) | Crea un desafío step-up vinculado a la acción |
| `/v3/auth/step-up/self` | `POST` | JWT de Usuario Final | Crea un desafío step-up de autoservicio (`action_type`: `account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`) |
| `/v3/auth/step-up/:id` | `GET` | JWT de Operador (`smartAccess:read`) | Consulta el estado del desafío (`pending`, `completed`, `expired`, `failed`), `verifiedMethod`, `amr` y `sandbox` |
| `/v3/auth/step-up/:id/inspect` | `GET` | JWT de Usuario Final | Obtiene la marca del desafío, `allowedMethods`, elegibilidad de factores en `availableForUser` y `sandbox` |
| `/v3/auth/step-up/:id/passkey/options` | `POST` | JWT de Usuario Final | Genera opciones de aserción WebAuthn acotadas al usuario (`rpId` y `allowCredentials`) para step-up con passkey |
| `/v3/auth/step-up/:id/complete` | `POST` | JWT de Usuario Final | Verifica uno de los 5 factores permitidos y emite el `proofToken` ES256 (`10` req / `60s` por desafío + IP) |
| `/v3/auth/step-up/verify` | `POST` | JWT de Operador (`smartAccess:read`) | Verificación en servidor de `proofToken`, `expectedActionType`, `expectedActionMetadata` / `expectedActionHash`, `expectedSub` y `sandbox` |

---

## Métodos Step-Up Soportados (`allowedMethods`)

Cada desafío define `allowedMethods` (por defecto `["passkey", "totp"]`) entre los 5 métodos soportados:

| Método | Factor | `amr` Resultante | Reglas de Verificación |
| --- | --- | --- | --- |
| `totp` | App Autenticadora RFC 6238 o Código de Recuperación | `["otp"]` o `["rec"]` | Verifica un código TOTP de 6 dígitos (ventana ±30s, protección atómica contra repetición) o un código de recuperación único de 8 caracteres |
| `passkey` | Passkey FIDO2 / WebAuthn | `["hwk", "uv"]` | Limita `allowCredentials` estrictamente al `AuthUser` autenticado y verifica la aserción vinculada a ese usuario |
| `face_liveness` | Prueba de Vida Facial Pasiva + Comparación 1:1 | `["bio", "face"]` | Ejecuta detección de vida anti-spoofing y comparación facial 1:1 contra la referencia facial registrada del usuario (falla de forma segura si no tiene rostro registrado) |
| `human_id` | Prueba Zero-Knowledge HumanAuthn | `["bio", "zkp"]` | Verifica una prueba HumanID de conocimiento cero registrada + selfie en vivo, cadena/QR de prueba HumanID + selfie en vivo o un `biometricValidationId` reciente (`<= 15 min`) validando tenant, proyecto, sujeto y anti-repetición atómica |
| `kyc` | KYC Gubernamental Verificado | `["kyc", "idv"]` | Confirma un `AppRegistration` de onboarding reciente (`<= 15 min`) en estado `COMPLETED` con una `DocumentValidation` `ACTIVE` no reemplazada (o aprobación manual explícita de KYC) vinculada al mismo usuario y proyecto, con protección de un solo uso (`409:step_up_proof_replayed`, `410:kyc_proof_expired`) |

---

## Flujo API Paso a Paso

### 1. Crear Desafío (Backend del Operador)

```http
POST https://api.verifik.co/v3/auth/step-up
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "authUserId": "AUTH_USER_ID",
  "actionType": "wire_transfer",
  "actionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  "returnUrl": "https://your-app.example.com/smart-access-callback",
  "ttlSeconds": 300
}
```

- La vinculación al sujeto exige al menos uno de `authUserId`, `externalUserId` o `email`. Los desafíos sin sujeto fallan de forma segura (`403:step_up_subject_mismatch`).
- `returnUrl`, si se envía, debe usar `https://` (o `http://localhost` / `http://127.0.0.1` en desarrollo local) y su origen debe coincidir con `integrations.redirectUrl` u `oauth.redirectUris` del `ProjectFlow`.

**Respuesta (`201 Created`):**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "authUserId": "AUTH_USER_ID",
    "externalUserId": null,
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:05:00.000Z",
    "challengeUrl": "https://access.verifik.co/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21"
  }
}
```

### 2. Inspeccionar Desafío y Factores Elegibles (Usuario Final)

```http
GET https://api.verifik.co/v3/auth/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21/inspect
Authorization: Bearer <END_USER_JWT>
```

**Respuesta (`200 OK`):**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "projectName": "Acme Banking",
    "branding": {},
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "availableForUser": {
      "totp": true,
      "passkey": true,
      "face_liveness": true,
      "human_id": false,
      "kyc": true
    },
    "sandbox": false,
    "expiresAt": "2026-12-10T20:05:00.000Z"
  }
}
```

### 3. Completar Desafío (5 Factores)

Redirige al usuario a la `challengeUrl` alojada (`https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>`) o llama directamente a `POST /v3/auth/step-up/:challengeId/complete` vía API o [`@verifik/access`](/verifik-es/acceso/sdks/core).

Los 5 métodos de verificación (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`), los payloads exactos de solicitud/respuesta, el comportamiento de la interfaz alojada y los códigos de error están documentados en **[Métodos de Verificación Step-Up](/verifik-es/acceso/metodos-step-up)**.

---

## Verificar la Prueba Antes de Ejecutar la Acción

### Verificación en Servidor vía API

```http
POST https://api.verifik.co/v3/auth/step-up/verify
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "proofToken": "<ES256_PROOF_JWT>",
  "expectedActionType": "wire_transfer",
  "expectedActionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "expectedSub": "AUTH_USER_ID"
}
```

*(También puedes enviar `expectedActionHash` directamente en lugar de `expectedActionMetadata`.)*

**Respuesta (`200 OK`):**

```json
{
  "data": {
    "valid": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "sub": "AUTH_USER_ID",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "verifiedMethod": "face_liveness",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "verifiedAt": "2026-12-10T20:01:00.000Z"
  }
}
```

> **Modo Sandbox / Demo (`sandbox: true | false`):** `complete`, `inspect`, `getChallenge` (`GET /v3/auth/step-up/:id`), `verify` y los webhooks `auth.step_up_completed` informan `sandbox: true | false`. Cuando `project.demoMode` está activo en un proyecto de demostración en producción, las pruebas Step-Up emiten `sandbox: true` y omiten la comparación facial en vivo y la vigencia KYC. Los backends de producción deben rechazar pruebas con `sandbox === true` (`allowSandbox: false` por defecto en `@verifik/access` y `@verifik/access-nextjs`).

Si cualquier campo en `actionMetadata` fue alterado (por ejemplo cambiando `amount` de `2500` a `25000`), la verificación falla de forma segura con **`403` (`step_up_action_hash_mismatch`)**.

### Verificación Sin Conexión vía JWKS ES256 (Node.js)

Usa [`verifyStepUpProofToken`](/verifik-es/acceso/sdks/core) en `@verifik/access` o cualquier librería JOSE estándar:

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifyStepUpProof(proofToken, projectId, expectedActionHash) {
  const { payload } = await jwtVerify(proofToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: projectId,
    algorithms: ["ES256"],
  });

  if (payload.typ !== "verifik.step_up+jwt" || payload.action_hash !== expectedActionHash) {
    throw new Error("Invalid or mismatched step-up proof");
  }
  if (payload.sandbox === true) {
    throw new Error("Sandbox step-up proofs are rejected in production");
  }
  return payload;
}
```

---

## Guías Relacionadas y Pruebas en Consola

- **[Métodos de Verificación Step-Up](/verifik-es/acceso/metodos-step-up)** — Payloads detallados para `passkey`, `totp`, `face_liveness`, `human_id` y `kyc`, interfaz alojada `/step-up/:challengeId` y códigos de error.
- **[Asistente de Configuración en Consola y Playground](/verifik-es/acceso/consola-configuracion-y-playground)** — Prueba de forma interactiva la creación de desafíos, inspección de prueba en `/smart-access-callback` y `POST /v3/auth/step-up/verify` en Detalle del Proyecto → **Security**.
- **[SDKs de SmartAccess (`@verifik/access*`)](/verifik-es/acceso/sdks)** — `launchStepUp` en cliente, `useStepUp()` / `<StepUpGuard>` en React, `requireStepUp()` en Next.js y `verifikStepUpGuard()` en Angular.
