---
id: autenticacion-step-up
title: API GA de Autenticación Step-Up
description: Protege acciones de alto riesgo (transferencias, pagos, cambios de rol) con desafíos AAL2 fail-closed y tokens de prueba JWKS ES256
slug: /acceso/autenticacion-step-up
---

# API GA de Autenticación Step-Up

La **API de Autenticación Step-Up** permite que cualquier backend —incluso aplicaciones que no usan SmartAccess para el inicio de sesión principal— proteja acciones sensibles (transferencias bancarias, aprobación de pagos, edición de cuentas o escalación de privilegios) detrás de un **desafío criptográfico fail-closed** vinculado al payload exacto de la acción.

---

## Cómo Funciona Step-Up Vinculado a la Acción

1. Tu backend llama a `POST /v3/auth/step-up` con `actionType` y `actionMetadata` (por ejemplo `{ amount: 2500, currency: "USD", beneficiary: "acct_99" }`).
2. Verifik calcula un **`actionHash`** SHA-256 determinístico sobre `{ actionType, actionMetadata }` y devuelve un `challengeId` de vida corta y la URL alojada `challengeUrl` (`https://access.verifik.co/step-up/:challengeId`).
3. El usuario completa la verificación con un factor fuerte permitido (**Passkey FIDO2** o **TOTP RFC 6238**).
4. Verifik marca atómicamente el desafío como `completed`, emite un **JWT de Prueba Step-Up ES256 de 5 minutos** (`typ: "verifik.step_up+jwt"`, firmado con la clave rotativa publicada en `/.well-known/jwks.json`) y envía un webhook firmado **`auth.step_up_completed`**.
5. Tu backend verifica el `proofToken` sin conexión mediante JWKS o usando `POST /v3/auth/step-up/verify` — confirmando tanto la firma criptográfica como que `action_hash` coincida con la transacción exacta ejecutada.

---

## Endpoints

| Endpoint | Método | Auth | Propósito |
| --- | --- | --- | --- |
| `/v3/auth/step-up` | `POST` | JWT de Operador | Crea un desafío step-up vinculado a la acción |
| `/v3/auth/step-up/:id` | `GET` | JWT de Operador | Consulta el estado del desafío (`pending`, `completed`, `expired`, `failed`) |
| `/v3/auth/step-up/:id/inspect` | `GET` | JWT de Usuario Final | Obtiene la marca del desafío y factores disponibles para el usuario |
| `/v3/auth/step-up/:id/complete` | `POST` | JWT de Usuario Final | Verifica TOTP o Passkey y emite el `proofToken` ES256 |
| `/v3/auth/step-up/verify` | `POST` | JWT de Operador | Verificación en servidor de `proofToken`, `expectedActionType`, `expectedActionMetadata` y `expectedSub` |

---

## Ejemplo: Proteger una Transferencia Bancaria

### 1. Crear Desafío

```http
POST https://api.verifik.co/v3/auth/step-up
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "authUserId": "AUTH_USER_ID",
  "actionType": "wire_transfer",
  "actionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "allowedMethods": ["passkey", "totp"],
  "ttlSeconds": 300
}
```

### 2. Verificar la Prueba Antes de Ejecutar la Transferencia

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

Si cualquier campo en `actionMetadata` fue alterado (por ejemplo cambiando `amount` de `2500` a `25000`), la verificación falla de forma segura con **`403` (`step_up_action_hash_mismatch`)**.

### Verificación Sin Conexión vía JWKS ES256 (Node.js)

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
  return payload;
}
```
