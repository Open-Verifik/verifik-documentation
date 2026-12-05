---
id: passkeys-magic-links-mfa
title: Passkeys, Magic Links y MFA TOTP
description: Passkeys FIDO2/WebAuthn sin contraseña, Magic Links de un solo uso para el mismo navegador y MFA con app autenticadora RFC 6238 con códigos de recuperación
slug: /acceso/passkeys-magic-links-mfa
---

# Passkeys, Magic Links y MFA TOTP

SmartAccess Fase 1 amplía la autenticación sin contraseña más allá de OTP por correo/teléfono y prueba de vida facial biométrica con tres métodos basados en estándares:

1. **Passkeys FIDO2 / WebAuthn** (`amr: ["hwk", "uv"]`, `acr: "aal2"`)
2. **Magic Links Reales** (`amr: ["ema", "mlk"]`, tokens criptográficos de un solo uso con vinculación opcional al mismo navegador)
3. **MFA con Autenticador TOTP RFC 6238** (`amr: [..., "otp"]`, `acr: "aal2"`, además de 10 códigos de recuperación de un solo uso)

---

## 1. Passkeys FIDO2 / WebAuthn

Activa `loginSettings.allowPasskeys: true` en el `ProjectFlow` de SmartAccess para permitir que los usuarios finales registren e inicien sesión con autenticadores de plataforma (Face ID, Touch ID, Windows Hello, Android Passkeys) o llaves de seguridad físicas.

### Endpoints

| Endpoint | Método | Auth | Propósito |
| --- | --- | --- | --- |
| `/v3/passkeys/register/options` | `POST` | JWT de usuario final | Genera opciones de registro WebAuthn (`PublicKeyCredentialCreationOptions`) y un `challengeId` de un solo uso |
| `/v3/passkeys/register/verify` | `POST` | JWT de usuario final | Verifica la atestación y almacena la clave pública de la credencial y el contador de firmas en el `AuthUser` |
| `/v3/passkeys/authenticate/options` | `POST` | Público | Genera opciones de aserción WebAuthn (`projectId`, sugerencia opcional `email`/`phone` o resident key descubrible) |
| `/v3/passkeys/authenticate/verify` | `POST` | Público | Verifica la aserción WebAuthn, exige protección contra clonación por contador de firmas y emite un JWT de sesión `acr: "aal2"` |
| `/v3/passkeys` | `GET` | JWT de usuario final u Operador | Lista los passkeys registrados (filtrados por el usuario o proyecto del tenant) |
| `/v3/passkeys/:id` | `DELETE` | JWT de usuario final u Operador | Revoca una credencial de passkey |

### Ejemplo de Flujo de Inicio de Sesión

```http
POST https://api.verifik.co/v3/passkeys/authenticate/options
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "email": "user@example.com"
}
```

Pasa el campo `data.options` devuelto a `navigator.credentials.get(...)` (o `@simplewebauthn/browser`) y luego envía la aserción a `/v3/passkeys/authenticate/verify`:

```json
{
  "challengeId": "RETURNED_CHALLENGE_ID",
  "projectId": "YOUR_PROJECT_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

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
  "email": "user@example.com",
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
| `/v3/auth/mfa/status` | `GET` | — | Devuelve `{ mfaPolicy, enrolled, mfaPending, recoveryCodesRemaining, issuer }` |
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
