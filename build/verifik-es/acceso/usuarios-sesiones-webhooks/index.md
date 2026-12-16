# Usuarios Auth, Sesiones y Webhooks Firmados

> Administra identidades unificadas de usuarios finales SmartAccess, sesiones en servidor y autoservicio, alcance de frontera de tokens de usuario final, borrado GDPR y webhooks auth.* firmados con HMAC-SHA256
> Canonical docs: https://docs.verifik.co/verifik-es/acceso/usuarios-sesiones-webhooks/

SmartAccess mantiene un directorio unificado por proyecto **`AuthUser`**, seguimiento del ciclo de vida de **`AuthSession`** en servidor (con gestión por operador y autoservicio para usuario final), aislamiento estricto por **frontera de tokens de usuario final** y **webhooks `auth.*` firmados con HMAC-SHA256** para sincronización en tiempo real con tu backend.

---

## 1. Directorio Unificado de Usuarios Auth (`/v3/auth/users`)

Cada autenticación exitosa en SmartAccess (OTP por Correo, OTP por Teléfono, Magic Link, Passkey, Prueba de Vida Facial o HumanID) crea o actualiza automáticamente un registro `AuthUser` vinculado al proyecto y enlaza sus `identities` verificadas.

Todos los endpoints siguientes requieren un JWT de operador (`Authorization: Bearer `) con permisos `smartAccess`.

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

### Endpoints de Gestión de Sesiones (Operador y Autoservicio de Usuario Final)

| Endpoint | Método | Auth | Descripción |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | JWT de Operador o Usuario Final | Lista sesiones (`status=active\|revoked\|expired\|all`, `page`, `perPage`). Los operadores pueden filtrar por `project` / `authUser`; los tokens de usuario final quedan estrictamente acotados a su propio `{ authUser, project }` y devuelven `isCurrent: true` en la sesión activa |
| `/v3/auth/sessions/:id/revoke` | `POST` | JWT de Operador o Usuario Final | Revoca inmediatamente una sesión (`{ "reason": "user_revoked" }`). Las llamadas de usuario final fallan de forma segura (`404:not_found`) ante sesiones de otro usuario o proyecto |
| `/v3/auth/sessions/revoke-all` | `POST` | JWT de Operador o Usuario Final | Revocación masiva de sesiones activas. Operadores envían `{ "authUser": "..." }` o `{ "project": "..." }`; los usuarios finales solo revocan sus propias sesiones activas y conservan la sesión actual con `{ "excludeCurrent": true }` (por defecto `true`, opcional `excludeSessionId`). Las llamadas de autoservicio pueden requerir `stepUpProof` / `x-step-up-proof` (`403:step_up_required` con `action_type: "account.sessions.revoke_all"`, `409:step_up_proof_replayed`, `401:session_invalid`) |

### Portal de Autoservicio y Frontera de Tokens para Usuario Final

Los usuarios finales pueden inspeccionar sesiones activas, administrar passkeys y configurar MFA TOTP desde el portal alojado `/account/security` o mediante las APIs de autoservicio `/v3/auth/sessions*` y `/v3/auth/passkeys*` (aisladas por una lista blanca explícita de denegación por defecto). Cuando una mutación devuelve `403:step_up_required` (`action_type`: `account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`), los clientes inician la verificación mediante `POST /v3/auth/step-up/self` y reintentan con `x-step-up-proof` o `stepUpProof` (con vinculación de prueba única entre `register/options` + `register/verify` y protección `409:last_factor_cannot_be_removed`). Consulta **[Portal de Seguridad Alojado y APIs de Autoservicio](/verifik-es/acceso/portal-de-seguridad)** para ver los endpoints de autoservicio, el anclaje de tenant/sujeto y la lista blanca completa de frontera de tokens.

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

Haz clic en cualquier evento `auth.*` para inspeccionar su sobre JSON firmado exacto, encabezados HTTP, referencia de campos y ejemplos de receptor:

| Tipo de evento | Cuándo se dispara | Referencia (.md) |
| --- | --- | --- |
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
    "email": "alex@example.com",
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
