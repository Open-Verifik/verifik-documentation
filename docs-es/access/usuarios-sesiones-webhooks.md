---
id: usuarios-sesiones-webhooks
title: Usuarios Auth, Sesiones y Webhooks Firmados
description: Administra identidades unificadas de usuarios finales SmartAccess, sesiones en servidor, borrado GDPR y webhooks auth.* firmados con HMAC-SHA256
slug: /acceso/usuarios-sesiones-webhooks
---

# Usuarios Auth, Sesiones y Webhooks Firmados

SmartAccess mantiene un directorio unificado por proyecto **`AuthUser`**, seguimiento del ciclo de vida de **`AuthSession`** en servidor y **webhooks `auth.*` firmados con HMAC-SHA256** para sincronización en tiempo real con tu backend.

---

## 1. Directorio Unificado de Usuarios Auth (`/v3/auth/users`)

Cada autenticación exitosa en SmartAccess (OTP por Correo, OTP por Teléfono, Magic Link, Passkey, Prueba de Vida Facial o HumanID) crea o actualiza automáticamente un registro `AuthUser` vinculado al proyecto y enlaza sus `identities` verificadas.

Todos los endpoints siguientes requieren un JWT de operador (`Authorization: Bearer <OPERATOR_JWT>`) con permisos `smartAccess`.

| Endpoint | Método | Descripción |
| --- | --- | --- |
| `/v3/auth/users` | `GET` | Directorio paginado (`project`, `search`, `status=active\|blocked\|all`, `page`, `perPage`, `sort`) |
| `/v3/auth/users/:id` | `GET` | Perfil detallado del usuario incluyendo `identities`, `mfaEnabled`, `activeSessionCount` y `recentSessions` |
| `/v3/auth/users/:id/block` | `POST` | Bloquea a un usuario (`{ "reason": "fraud_check" }`), revocando de inmediato todas las `AuthSession` activas y magic links pendientes |
| `/v3/auth/users/:id/unblock` | `POST` | Restaura a `active` a un usuario bloqueado |
| `/v3/auth/users/:id` | `DELETE` | **Borrado GDPR** — elimina permanentemente el `AuthUser`, todas sus `AuthSession`, `PasskeyCredential`, `MfaFactor` y `MagicLinkToken` pendientes |

---

## 2. Motor de Sesiones en Servidor (`/v3/auth/sessions`)

Configura políticas de sesión por proyecto en `ProjectFlow.sessionSettings`:

| Ajuste | Por Defecto | Rango | Descripción |
| --- | --- | --- | --- |
| `accessTokenTtlSeconds` | `900` (15 min) | `60`–`86400` | Vigencia de los JWTs de acceso emitidos |
| `sessionTtlSeconds` | `86400` (24 h) | `300`–`2592000` | Duración absoluta de la sesión en servidor |
| `idleTimeoutSeconds` | `0` (desactivado) | `0`–`86400` | Expiración deslizante por inactividad |
| `maxActiveSessions` | `10` | `1`–`100` | Máximo de sesiones activas simultáneas por usuario (la más antigua se expulsa automáticamente) |
| `singleSessionOnly` | `false` | booleano | Revoca todas las sesiones existentes cada vez que el usuario inicia sesión en un nuevo dispositivo |

### Endpoints de Gestión de Sesiones

| Endpoint | Método | Descripción |
| --- | --- | --- |
| `/v3/auth/sessions` | `GET` | Lista sesiones (`project`, `authUser`, `status=active\|revoked\|expired\|all`, `page`, `perPage`) |
| `/v3/auth/sessions/:id/revoke` | `POST` | Revoca inmediatamente una sesión (`{ "reason": "admin_revoked" }`) |
| `/v3/auth/sessions/revoke-all` | `POST` | Revocación masiva de sesiones activas para `{ "authUser": "..." }` o `{ "project": "..." }` |

---

## 3. Webhooks `auth.*` Firmados con HMAC-SHA256

Cuando el `ProjectFlow` de SmartAccess vincula un Webhook y tiene configurado un secreto de firma, Verifik emite eventos JSON estandarizados y firmados sobre HTTPS (con protección contra SSRF) en cada acción del ciclo de vida de autenticación.

### Endpoints de Firma de Webhooks (Operador)

| Endpoint | Método | Descripción |
| --- | --- | --- |
| `/v3/auth/webhooks/:projectFlowId/signing` | `GET` | Consulta la URL del webhook, vista previa del secreto (`whsec_••••xxxx`) y tipos de evento `auth.*` disponibles |
| `/v3/auth/webhooks/:projectFlowId/signing/rotate` | `POST` | Genera o rota el secreto de firma `whsec_...` (texto plano mostrado una vez; cifrado con AES-256-GCM en reposo) |
| `/v3/auth/webhooks/:projectFlowId/test` | `POST` | Envía una entrega firmada `auth.webhook.test` a la URL vinculada y devuelve el estado de entrega |

### Catálogo de Eventos

| Tipo de Evento | Disparador |
| --- | --- |
| `auth.login.succeeded` | Sesión de usuario final y JWT emitidos tras la autenticación |
| `auth.session.revoked` | Sesión individual o sesiones de usuario revocadas |
| `auth.user.blocked` | Operador bloqueó un `AuthUser` |
| `auth.user.unblocked` | Operador desbloqueó un `AuthUser` |
| `auth.user.erased` | Operador ejecutó borrado GDPR de un `AuthUser` |
| `auth.passkey.registered` | Usuario final registró una nueva Passkey FIDO2 |
| `auth.passkey.revoked` | Credencial de passkey revocada por usuario u operador |
| `auth.mfa.enrolled` | Usuario final confirmó el registro del autenticador TOTP |
| `auth.mfa.reset` | Operador restableció los factores MFA de un usuario |
| `auth.webhook.test` | Operador disparó una entrega de prueba |

### Headers de Solicitud y Envoltura del Payload

Cada entrega incluye:

```http
POST https://your-backend.example.com/webhooks/verifik
Content-Type: application/json
X-Verifik-Event: auth.login.succeeded
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1796070000
X-Verifik-Signature: t=1796070000,v1=9e8f...64_hex_chars...
```

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.login.succeeded",
  "created": 1796070000,
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "data": {
    "authUserId": "USER_ID",
    "sessionId": "SESSION_ID",
    "email": "user@example.com",
    "method": "magicLink",
    "amr": ["ema", "mlk"],
    "acr": "aal1",
    "mfaPending": false
  }
}
```

### Verificación de Firma (Node.js)

Verifica siempre `X-Verifik-Signature` contra los **bytes exactos sin procesar del cuerpo** (antes de parsear JSON) y rechaza marcas de tiempo con más de 5 minutos (`300` segundos) de antigüedad para evitar ataques de repetición:

```js
import crypto from "crypto";

export function verifyVerifikWebhook(rawBody, signatureHeader, signingSecret, toleranceSeconds = 300) {
  if (!signatureHeader || !signingSecret) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(",").map((segment) => {
      const idx = segment.indexOf("=");
      return [segment.slice(0, idx).trim(), segment.slice(idx + 1).trim()];
    })
  );

  const timestamp = Number(parts.t);
  if (!Number.isFinite(timestamp) || Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSeconds) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", signingSecret)
    .update(`${timestamp}.${rawBody}`, "utf8")
    .digest("hex");

  const actualBuf = Buffer.from(parts.v1 || "", "hex");
  const expectedBuf = Buffer.from(expected, "hex");
  return actualBuf.length === expectedBuf.length && crypto.timingSafeEqual(actualBuf, expectedBuf);
}
```

### Verificación de Firma (Python)

```python
import hashlib
import hmac
import time


def verify_verifik_webhook(
    raw_body: bytes,
    signature_header: str,
    signing_secret: str,
    tolerance_seconds: int = 300,
) -> bool:
    if not signature_header or not signing_secret:
        return False

    parts = {}
    for segment in signature_header.split(","):
        if "=" in segment:
            k, v = segment.split("=", 1)
            parts[k.strip()] = v.strip()

    try:
        timestamp = int(parts.get("t", "0"))
    except ValueError:
        return False

    if abs(int(time.time()) - timestamp) > tolerance_seconds:
        return False

    signed_payload = f"{timestamp}.".encode("utf-8") + raw_body
    expected = hmac.new(
        signing_secret.encode("utf-8"),
        signed_payload,
        hashlib.sha256,
    ).hexdigest()

    return hmac.compare_digest(parts.get("v1", ""), expected)
```
