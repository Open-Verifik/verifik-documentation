---
id: portal-de-seguridad
title: Portal de Seguridad Alojado y APIs de Autoservicio
description: Portal de autoservicio para usuario final (/account/security) y APIs de AuthSessions, Passkeys (con metadatos AAGUID y renombrado), MFA TOTP y aislamiento por frontera de tokens
slug: /acceso/portal-de-seguridad
---

# Portal de Seguridad Alojado y APIs de Autoservicio

SmartAccess incluye un **Portal de Seguridad para Usuario Final** alojado en `https://access.verifik.co/account/security` para que los usuarios finales inspeccionen sesiones activas, administren Passkeys FIDO2 y configuren MFA con autenticador TOTP sin construir pantallas de configuración propias. Cada capacidad también está expuesta vía APIs de autoservicio `/v3/*` y [`@verifik/access`](/verifik-es/acceso/sdks/core).

---

## 1. Portal Alojado (`/account/security`)

Redirige directamente a los usuarios finales autenticados hacia:

```text
https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>&tab=passkeys
```

- **Parámetros de Consulta e Higiene de Token:** Acepta `?token=<END_USER_SESSION_JWT>` (eliminado inmediatamente de la barra de direcciones mediante `history.replaceState`, o usa `localStorage.getItem("accessToken")` como respaldo) y el parámetro opcional `?tab=sessions|passkeys|mfa`.
- **Interfaz Accesible y Adaptable al Tema:** Barra de pestañas accesible por teclado (`sessions`, `passkeys`, `mfa`), tabla adaptable de sesiones (tarjetas apiladas `@container` en pantallas estrechas), modales nativos `<dialog>` de confirmación y soporte completo de tema claro y oscuro.

---

## 2. Pestaña Sesiones Activas y APIs de Sesión en Autoservicio

Los tokens de sesión de usuario final solo pueden inspeccionar y revocar sus propias `AuthSession` dentro del mismo `{ authUser, project }`:

| Endpoint | Método | Auth | Comportamiento |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | JWT de Usuario Final u Operador | Lista sesiones (`status=active\|revoked\|expired\|all`, `page`, `perPage`). Los tokens de usuario final quedan estrictamente acotados a su propio `{ authUser, project }` y devuelven `isCurrent: true` en la sesión activa |
| `/v3/auth/sessions/:id/revoke` | `POST` | JWT de Usuario Final u Operador | Revoca una sesión (`{ "reason": "user_revoked" }`). Las llamadas de usuario final fallan de forma segura (`404`) ante sesiones de otro usuario o proyecto |
| `/v3/auth/sessions/revoke-all` | `POST` | JWT de Usuario Final u Operador | Revocación masiva de sesiones activas del usuario; admite `{ "excludeCurrent": true, "excludeSessionId": "..." }` (por defecto mantiene activa la sesión actual). Puede requerir `stepUpProof` (header `x-step-up-proof` o body) para `account.sessions.revoke_all` |

- Cualquier parámetro `client`, `project` o `authUser` enviado con un token de usuario final en query o body es ignorado.
- Cada solicitud valida el `jti` / `sid` activo en MongoDB (`401:session_invalid` si fue revocada o expiró; `403:auth_user_blocked` si el usuario está bloqueado).
- Para directorio de usuarios para operadores, configuración de políticas de sesión y borrado GDPR, consulta [Usuarios Auth, Sesiones y Webhooks Firmados](/verifik-es/acceso/usuarios-sesiones-webhooks).

---

## 3. Pestaña Passkeys y APIs de Passkeys en Autoservicio

Los endpoints protegidos de registro y gestión de passkeys (`register/{options,verify}`, `GET`, `PATCH`, `DELETE`) están montados bajo `/v3/passkeys/*` y `/v3/auth/passkeys/*`:

- **Detección de Capacidades:** El portal verifica `PublicKeyCredential.getClientCapabilities()` antes de mostrar el flujo **Add Passkey**.
- **Identificación de Proveedor (`aaguid`):** Mapea valores `aaguid` FIDO a nombres e iconos reconocibles (iCloud Keychain, Google Password Manager, Windows Hello, 1Password, Bitwarden, YubiKey, etc.), con respaldo limpio para AAGUID cero (`00000000-0000-0000-0000-000000000000`).
- **Renombrado en Línea y Revocación:** Renombra credenciales (`1`–`120` caracteres) vía `PATCH /v3/auth/passkeys/:id` con `{ "deviceName": "MacBook Pro Trabajo" }` (o `{ "nickname": "..." }`) y revoca mediante `DELETE /v3/auth/passkeys/:id` (protegido contra eliminar el último factor de autenticación restante con `409:last_factor_cannot_be_removed`).
- **Sincronización de Gestores de Contraseñas:** Invoca `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })` al cargar y después de eliminar, usando el `rpId` entregado por el servidor e IDs **Base64URL sin relleno** validados (`^[A-Za-z0-9_-]+$`).

### Respuesta de Listado en Autoservicio (`GET /v3/auth/passkeys`)

```json
{
  "data": {
    "rpId": "access.verifik.co",
    "userId": "NjZmY...",
    "credentials": [
      {
        "_id": "PASSKEY_RECORD_ID",
        "credentialId": "eHl6...",
        "deviceName": "Chrome on macOS",
        "nickname": "Chrome on macOS",
        "aaguid": "fbfc3007-154e-4ecc-8c0b-6e020557d7bd",
        "deviceType": "multiDevice",
        "backedUp": true,
        "transports": ["internal", "hybrid"],
        "rpId": "access.verifik.co",
        "status": "active",
        "createdAt": "2026-12-01T14:22:00.000Z",
        "lastUsedAt": "2026-12-10T18:10:00.000Z"
      }
    ]
  }
}
```

---

## 4. Pestaña Autenticador (MFA TOTP)

Dentro de la pestaña **Authenticator** (respaldada por `/v3/auth/mfa/*`):

- **Registro y Confirmación:** Muestra un código QR + clave manual Base32 copiable (`POST /v3/auth/mfa/totp/enroll`) y activa TOTP al verificar el primer código de 6 dígitos (`POST /v3/auth/mfa/totp/confirm`), revelando **10 códigos de recuperación de un solo uso**.
- **Regeneración y Desactivación:** Muestra los códigos de recuperación restantes (`GET /v3/auth/mfa/status`), permite regenerar 10 códigos nuevos con copia/descarga `.txt` (`POST /v3/auth/mfa/recovery-codes/regenerate`) y desactivar TOTP mediante confirmación en `<dialog>` nativo (`POST /v3/auth/mfa/totp/disable`, rechazado con `403:mfa_required_by_policy` cuando `mfaPolicy === "required"`).

---

## 5. Guardias Step-Up de Autoservicio (`POST /v3/auth/step-up/self`)

Las mutaciones sensibles de la cuenta en el Portal de Seguridad y las APIs de autoservicio están protegidas por guardias Step-Up fail-closed:

- **Crear un Desafío de Autoservicio:** Llama a `POST /v3/auth/step-up/self` con `Authorization: Bearer <END_USER_SESSION_JWT>` y `{ "actionType": "<ACTION_TYPE>" }` (también acepta `action_type`) para:
  - `account.sessions.revoke_all` — revocar todas las sesiones activas (`POST /v3/auth/sessions/revoke-all`)
  - `account.passkey.register` — registrar un nuevo passkey (`POST /v3/passkeys/register/options` + `POST /v3/passkeys/register/verify` y `/v3/auth/passkeys/register/*`)
  - `account.passkey.delete` — eliminar un passkey existente (`DELETE /v3/passkeys/:id` y `DELETE /v3/auth/passkeys/:id`)
- **Step-Up Requerido (`403 step_up_required`):** Cuando se requiere verificación Step-Up y no se adjunta una prueba válida, el endpoint devuelve `403` con `code: "step_up_required"` y `action_type` indicando la acción de autoservicio que debe verificarse.
- **Envío de la Prueba (`stepUpProof` / `x-step-up-proof`):** Tras completar el desafío, envía el `proofToken` en el encabezado `x-step-up-proof` o en el campo JSON `stepUpProof` del cuerpo.
- **Vinculación de Prueba Única en Registro:** `register/options` y `register/verify` vinculan el mismo `stepUpProof` de un solo uso entre ambos pasos de la ceremonia de registro WebAuthn. Reutilizar una prueba consumida en otro registro o mutación falla de forma segura con **`409` (`step_up_proof_replayed`)**.
- **Protección de Último Factor y Sesión:** Eliminar el último factor de autenticación restante falla con **`409` (`last_factor_cannot_be_removed`)**; las sesiones expiradas, revocadas o ausentes fallan con **`401` (`session_invalid`)**.

---

## 6. Alcance de Frontera de Tokens de Usuario Final

Cuando se presenta un JWT de flujo de usuario final en rutas protegidas en lugar de un JWT de operador, Verifik aplica una lista blanca explícita de denegación por defecto para rutas de usuario final:

- **Principales de Sesión de Login (`sub` obligatorio):** Solo los tokens de inicio de sesión SmartAccess autenticados (`accessType: login_*` o `biometric_step_up` con `sub`) pueden acceder a Step-Up, Passkeys, Sesiones y MFA de autoservicio. Los tokens de captura/onboarding (AppRegistration, LivenessSession, Lead, Guest, KYB, SmartLink) se rechazan con `403`.
- **Bloqueo por MFA Pendiente (`mfaPending: true`):** Mientras el registro o desafío TOTP está pendiente, únicamente se permiten `GET /v3/auth/mfa/status` y `POST /v3/auth/mfa/totp/{enroll,confirm,verify}`. Las rutas de gestión MFA (`disable`, `recovery-codes/regenerate`), Step-Up, Passkeys, Sesiones, `GET /v2/app-logins/:id` y `POST /oauth2/authorize/complete` fallan de forma segura hasta completar MFA.
- **Bloqueo por Step-Up Biométrico Pendiente (`stepUpPending: true`):** Los tokens en espera de step-up biométrico obligatorio tras OTP quedan bloqueados para Passkeys, Sesiones y `GET /v2/app-logins/:id` hasta completar la verificación biométrica.
- **Rutas Permitidas de Autoservicio:**
  - Step-Up: `POST /v3/auth/step-up/self`, `GET /v3/auth/step-up/:id/inspect`, `POST /v3/auth/step-up/:id/passkey/options`, `POST /v3/auth/step-up/:id/complete`
  - Passkeys: `POST /v3/passkeys/register/{options,verify}`, `GET /v3/passkeys`, `PATCH /v3/passkeys/:id`, `DELETE /v3/passkeys/:id` (además de alias `/v3/auth/passkeys*`)
  - Sesiones: `GET /v3/auth/sessions`, `POST /v3/auth/sessions/:id/revoke`, `POST /v3/auth/sessions/revoke-all`
  - MFA: `GET /v3/auth/mfa/status`, `POST /v3/auth/mfa/totp/{enroll,confirm,verify,disable}`, `POST /v3/auth/mfa/recovery-codes/regenerate`, `DELETE /v3/auth/mfa/totp`
  - Finalización OIDC: `POST /oauth2/authorize/complete` (y `/v3/oauth2/authorize/complete`)

---

## Guías Relacionadas

- [Passkeys, Magic Links y MFA TOTP](/verifik-es/acceso/passkeys-magic-links-mfa)
- [Usuarios Auth, Sesiones y Webhooks Firmados](/verifik-es/acceso/usuarios-sesiones-webhooks)
- [SDKs de SmartAccess (`@verifik/access*`)](/verifik-es/acceso/sdks)
