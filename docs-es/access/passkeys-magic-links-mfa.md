---
id: passkeys-magic-links-mfa
title: Passkeys, Magic Links y MFA TOTP
description: Passkeys FIDO2/WebAuthn sin contraseña, Magic Links de un solo uso para el mismo navegador, MFA con app autenticadora RFC 6238 y Portal de Seguridad alojado en /account/security
slug: /acceso/passkeys-magic-links-mfa
---

# Passkeys, Magic Links y MFA TOTP

SmartAccess amplía la autenticación sin contraseña más allá de OTP por correo/teléfono y prueba de vida facial biométrica con tres métodos basados en estándares y un portal de autoservicio alojado:

1. **Passkeys FIDO2 / WebAuthn** (`amr: ["hwk", "uv"]`, `acr: "aal2"`)
2. **Magic Links Reales** (`amr: ["ema", "mlk"]`, tokens criptográficos de un solo uso con vinculación opcional al mismo navegador)
3. **MFA con Autenticador TOTP RFC 6238** (`amr: [..., "otp"]`, `acr: "aal2"`, además de 10 códigos de recuperación de un solo uso)
4. **Portal de Seguridad para Usuario Final Alojado** (`https://access.verifik.co/account/security`) para gestión de sesiones, passkeys y MFA TOTP

---

## 1. Passkeys FIDO2 / WebAuthn

Activa `loginSettings.allowPasskeys: true` en el `ProjectFlow` de SmartAccess para permitir que los usuarios finales registren e inicien sesión con autenticadores de plataforma (Face ID, Touch ID, Windows Hello, Android Passkeys) o llaves de seguridad físicas.

### Endpoints

Los endpoints protegidos de registro y gestión de passkeys (`register/{options,verify}`, `GET`, `PATCH`, `DELETE`) están disponibles tanto en `/v3/passkeys/*` como en `/v3/auth/passkeys/*`. Las rutas públicas de aserción (`authenticate/{options,verify}`) están montadas únicamente en `/v3/passkeys/*`:

| Endpoint | Método | Auth | Propósito |
| --- | --- | --- | --- |
| `/v3/passkeys/register/options` · `/v3/auth/passkeys/register/options` | `POST` | JWT de usuario final | Genera opciones de registro WebAuthn (`PublicKeyCredentialCreationOptions`) y un `challengeId` de un solo uso; vincula `stepUpProof` / `x-step-up-proof` cuando se requiere Step-Up `account.passkey.register` |
| `/v3/passkeys/register/verify` · `/v3/auth/passkeys/register/verify` | `POST` | JWT de usuario final | Verifica la atestación, valida el `stepUpProof` / `x-step-up-proof` de un solo uso vinculado y almacena clave pública, `aaguid` y contador de firmas en el `AuthUser` |
| `/v3/passkeys/authenticate/options` | `POST` | Público (o JWT de usuario final en step-up) | Genera opciones de aserción WebAuthn (`projectId`, sugerencia opcional `email`/`phone`, o `allowCredentials` acotado al usuario para sesiones válidas activas; los tokens bearer inválidos, revocados, de otro proyecto, `mfaPending` o `stepUpPending` se ignoran y hacen fallback seguro a inicio de sesión anónimo descubrible) |
| `/v3/passkeys/authenticate/verify` | `POST` | Público | Verifica la aserción WebAuthn, exige protección contra clonación por contador de firmas y emite un JWT de sesión `acr: "aal2"` |
| `/v3/passkeys` · `/v3/auth/passkeys` | `GET` | JWT de usuario final u Operador | Lista los passkeys registrados con `{ rpId, userId, credentials }` (`userId` y `credentialId` en Base64URL sin relleno) |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `PATCH` | JWT de usuario final u Operador | Renombra un passkey (`{ "deviceName": "..." }` o `{ "nickname": "..." }`, `1`–`120` caracteres) |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `DELETE` | JWT de usuario final u Operador | Revoca una credencial de passkey (`403:step_up_required` con `action_type: "account.passkey.delete"`, `409:last_factor_cannot_be_removed`, `401:session_invalid`) |

### Ejemplo de Flujo de Inicio de Sesión

```http
POST https://api.verifik.co/v3/passkeys/authenticate/options
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "email": "alex@example.com"
}
```

Pasa el campo `data.options` devuelto (usando siempre el `options.rpId` entregado por el servidor) a `navigator.credentials.get(...)` y luego envía la aserción a `/v3/passkeys/authenticate/verify`:

```json
{
  "challengeId": "RETURNED_CHALLENGE_ID",
  "projectId": "YOUR_PROJECT_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- **Fallback Anónimo Seguro en `authenticate/options`:** Si `POST /v3/passkeys/authenticate/options` recibe un token `Authorization: Bearer` inválido, expirado, revocado, de otro proyecto, `mfaPending` o `stepUpPending`, el endpoint ignora el token y realiza un fallback seguro a opciones anónimas de inicio de sesión descubrible en lugar de fallar o filtrar credenciales del usuario.
- **Guardias Step-Up para Passkeys en Autoservicio:** Registrar o eliminar un passkey puede devolver **`403` (`step_up_required`)** con `action_type` (`account.passkey.register` o `account.passkey.delete`). Crea un desafío de autoservicio mediante `POST /v3/auth/step-up/self`, complétalo y envía la prueba en `x-step-up-proof` o `stepUpProof`. Para el registro, `register/options` y `register/verify` vinculan el mismo `stepUpProof` de un solo uso entre ambas llamadas (`409:step_up_proof_replayed` al reutilizar). Eliminar el último factor restante devuelve `409:last_factor_cannot_be_removed`, y las sesiones inválidas o revocadas devuelven `401:session_invalid`.

### Respuesta de Listado y Renombrado de Passkeys

`GET /v3/auth/passkeys` devuelve `{ data: { rpId, userId, credentials }, rpId, userId, credentials, total, limit, page, pages }` (mientras que `GET /v3/passkeys` mantiene `data` como arreglo de credenciales junto con `rpId`, `userId` y `credentials` en el nivel superior). Nunca expone los bytes de `publicKey`; los registros sanitizados incluyen:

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
        "aaguid": "fbfc3007-154e-4ecc-8c0b-6e02055707bd",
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

- `userId` y cada `credentials[].credentialId` son cadenas **Base64URL sin relleno** (`^[A-Za-z0-9_-]+$`), listas para sincronizar gestores de contraseñas mediante `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })`.
- Renombra vía `PATCH https://api.verifik.co/v3/auth/passkeys/:id` con `{ "deviceName": "MacBook Pro Trabajo" }` (o `{ "nickname": "MacBook Pro Trabajo" }`).

---

## 2. Magic Links Reales

Activa `loginSettings.magicLink: true` en el `ProjectFlow` de SmartAccess. Configuraciones opcionales:

- `loginSettings.magicLinkTtlSeconds`: Expiración del token en segundos (`120`–`3600`, por defecto `600`).
- `loginSettings.magicLinkSameBrowser`: Por defecto `true`. Cuando está activo, `/send` establece una cookie firmada `HttpOnly; SameSite=Lax` (`verifik_ml_bind`) para que los enlaces abiertos en un navegador distinto requieran confirmación o fallen la verificación entre navegadores.

### Enviar Magic Link

```http
POST https://api.verifik.co/v3/auth/magic-link/send
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "language": "es"
}
```

- Genera un token criptográfico aleatorio de 256 bits y almacena **únicamente su hash SHA-256** en MongoDB.
- Envía un correo con tu marca hacia `https://access.verifik.co/magic-link/verify?token=<RAW_TOKEN>`.
- Aplica enfriamiento de reenvío por correo (`429:magic_link_cooldown`) y reglas de lista blanca del proyecto.

### Inspeccionar y Verificar un Magic Link

```http
POST https://api.verifik.co/v3/auth/magic-link/inspect
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

Devuelve la marca del proyecto, correo enmascarado, expiración y `sameBrowserMatch` sin consumir el token (de modo que los escáneres de seguridad de correo que pre-cargan la URL no quemen el enlace).

Cuando el usuario hace clic en **Continuar** (o se auto-verifica en el mismo navegador):

```http
POST https://api.verifik.co/v3/auth/magic-link/verify
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

Consume el token atómicamente (uso único; el reintento devuelve `409:magic_link_already_used`), crea o actualiza `AuthUser` + `AuthSession` y devuelve `{ token, appLogin, authUser, redirectUrl }`.

---

## 3. MFA con Autenticador TOTP RFC 6238 y Códigos de Recuperación

Configura la exigencia de MFA por proyecto en `ProjectFlow.loginSettings`:

| Campo | Valores | Descripción |
| --- | --- | --- |
| `loginSettings.mfaPolicy` | `"off"` (por defecto), `"optional"`, `"required"` | Controla si los inicios de sesión AAL1 (OTP por correo, OTP por teléfono, Magic Link) sugieren configuración opcional o exigen verificación TOTP antes de habilitar OIDC / acceso a la app |
| `loginSettings.mfaIssuer` | String (máx. 64 caracteres) | Etiqueta del emisor mostrada en Google Authenticator, 1Password, Authy o Microsoft Authenticator (por defecto el nombre del proyecto) |

> **Exigencia AAL2:** Cuando `mfaPolicy` es `"required"` o el usuario ya tiene TOTP registrado, los tokens de inicio de sesión AAL1 incluyen `mfaPending: true` (`mfaAction: "enroll" | "challenge"`). Tanto `/oauth2/authorize/complete` como `/v2/auth/project-login` rechazan tokens con `mfaPending` mediante **`403` (`mfa_required`)** hasta que la verificación TOTP eleve la `AuthSession` a `acr: "aal2"`.

### Endpoints MFA para Usuario Final

Todas las rutas MFA de usuario final requieren `Authorization: Bearer <END_USER_SESSION_JWT>`:

| Endpoint | Método | Body | Descripción |
| --- | --- | --- | --- |
| `/v3/auth/mfa/status` | `GET` | — | Devuelve `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }` |
| `/v3/auth/mfa/totp/enroll` | `POST` | — | Genera un secreto RFC 4648 Base32 de 20 bytes (cifrado con AES-256-GCM en reposo) y la URI `otpauth://totp/...` para renderizar el QR |
| `/v3/auth/mfa/totp/confirm` | `POST` | `{ "code": "123456" }` | Verifica el primer código de 6 dígitos, activa TOTP, eleva la sesión a `aal2`, devuelve un `token` actualizado y **10 códigos de recuperación de un solo uso** (`XXXX-XXXX`, almacenados con hash SHA-256) |
| `/v3/auth/mfa/totp/verify` | `POST` | `{ "code": "123456" }` o `{ "code": "ABCD-EFGH" }` | Verifica un código TOTP de 6 dígitos (ventana ±30s, protección atómica contra repetición por paso) o un código de recuperación único; devuelve el `token` elevado a `aal2` |
| `/v3/auth/mfa/recovery-codes/regenerate` | `POST` | `{ "code": "123456" }` | Reemplaza los códigos de recuperación existentes con 10 nuevos después de verificar un código TOTP vigente |
| `/v3/auth/mfa/totp/disable` | `POST` | `{ "code": "123456" }` | Desactiva TOTP para el usuario (rechazado con `403:mfa_required_by_policy` cuando `mfaPolicy === "required"`) |

### Protección contra Bloqueo y Repetición

- **Protección contra repetición:** Cada paso de tiempo TOTP de 30 segundos verificado se registra atómicamente (`lastUsedStep`); reutilizar el mismo código dentro del paso devuelve **`403` (`totp_code_replayed`)**.
- **Bloqueo por fuerza bruta:** 5 códigos inválidos consecutivos bloquean el factor durante 5 minutos y devuelven **`429` (`mfa_locked_out`)**.

### Restablecimiento MFA por Operador

Si un usuario pierde tanto su dispositivo autenticador como sus códigos de recuperación, un operador autorizado del espacio de trabajo (`smartAccess:update`) puede restablecer su factor MFA:

```http
DELETE https://api.verifik.co/v3/auth/users/:userId/mfa
Authorization: Bearer <OPERATOR_JWT>
```

Elimina los registros `MfaFactor` del usuario, limpia `mfaEnabled: false` y emite un webhook firmado `auth.mfa.reset`.

---

## 4. Portal de Seguridad Alojado (`/account/security`)

Envía a tus usuarios autenticados a `https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>` para que administren sus sesiones activas, renombren o revoquen Passkeys (con reconocimiento de proveedor vía `aaguid` y sincronización de gestor de contraseñas) y configuren MFA TOTP sin construir interfaces desde cero.

Consulta **[Portal de Seguridad Alojado y APIs de Autoservicio](/verifik-es/acceso/portal-de-seguridad)** para conocer los parámetros de consulta, higiene de tokens, aislamiento por frontera de tokens de usuario final, guardias Step-Up de autoservicio (`POST /v3/auth/step-up/self`) y detalles de gestión.
