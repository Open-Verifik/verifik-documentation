---
id: oidc-y-jwks
title: OAuth 2.0 / OIDC y JWKS ES256
sidebar_label: "OAuth 2.0 / OIDC y JWKS ES256"
description: Integra SmartAccess como proveedor OpenID Connect compatible con estándares mediante firma asimétrica JWT ES256, PKCE S256 y rotación de refresh tokens
slug: /acceso/oidc-y-jwks
---

# OAuth 2.0 / OIDC y JWKS ES256

SmartAccess funciona como un **Proveedor OAuth 2.0 / OpenID Connect (OIDC)** compatible con estándares, permitiendo que cualquier aplicación web, móvil o backend (NextAuth, Auth.js, federación Auth0/Okta, Passport, Spring Security o clientes personalizados) autentique usuarios con Verifik y verifique tokens de ID asimétricos **ES256** (`P-256`) sin conexión mediante JWKS.

---

## Descubrimiento y Claves Públicas (JWKS)

Toda integración OIDC de SmartAccess comienza desde el documento estándar de descubrimiento OpenID y el conjunto rotativo de claves web JSON ES256:

| Endpoint | Método | Descripción |
| --- | --- | --- |
| `/.well-known/openid-configuration` | `GET` | Metadatos estándar de descubrimiento OIDC (también disponible en `/v3/oidc/.well-known/openid-configuration`) |
| `/.well-known/jwks.json` | `GET` | Claves públicas de firma EC (`P-256`, `alg: "ES256"`) (también disponible en `/v3/oidc/.well-known/jwks.json`) |

```bash
curl -s https://api.verifik.co/.well-known/openid-configuration | jq .
```

### Verificación de Tokens de ID con JWKS (Node.js)

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifySmartAccessIdToken(idToken, expectedClientId) {
  const { payload } = await jwtVerify(idToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: expectedClientId,
    algorithms: ["ES256"],
  });

  // payload.sub -> ID de AuthUser
  // payload.amr -> ej. ["ema", "otp"] o ["hwk", "uv"]
  // payload.acr -> "aal1" o "aal2"
  return payload;
}
```

---

## Flujo Authorization Code con PKCE (`S256`)

PKCE (`code_challenge_method=S256`) está **exigido por defecto** (`requirePkce: true`) tanto para SPAs públicas y aplicaciones móviles como para clientes de servidor confidenciales.

### 1. Redirigir al Usuario a `/oauth2/authorize`

```http
GET https://api.verifik.co/oauth2/authorize
  ?response_type=code
  &client_id=sa_client_YOUR_CLIENT_ID
  &redirect_uri=https://yourapp.com/callback
  &scope=openid%20profile%20email%20offline_access
  &state=RANDOM_CSRF_STATE
  &nonce=RANDOM_OIDC_NONCE
  &code_challenge=BASE64URL_SHA256_VERIFIER
  &code_challenge_method=S256
```

SmartAccess redirige al usuario a la interfaz de inicio de sesión alojada de SmartAccess (`access.verifik.co/sign-in/<projectId>?oidc_req=<requestId>`). Después de que el usuario completa la autenticación (y cualquier MFA TOTP o verificación biométrica adicional requerida), la interfaz de inicio de sesión completa la autorización mediante:

```http
POST https://api.verifik.co/oauth2/authorize/complete
Authorization: Bearer <END_USER_SESSION_JWT>
Content-Type: application/json
```

```json
{
  "requestId": "OIDC_REQUEST_ID"
}
```

> Si `mfaPolicy` es `"required"` o el usuario ya tiene MFA TOTP registrado y aún no ha completado el segundo factor (`mfaPending: true`), `/oauth2/authorize/complete` rechaza la solicitud con **`403` (`mfa_required`)** hasta que la verificación TOTP eleve la sesión a `acr: "aal2"`.

En caso de éxito, el navegador redirige de vuelta a `redirect_uri?code=<AUTH_CODE>&state=<STATE>`.

---

### 2. Intercambiar el Código de Autorización por Tokens

```http
POST https://api.verifik.co/oauth2/token
Content-Type: application/json
```

```json
{
  "grant_type": "authorization_code",
  "client_id": "sa_client_YOUR_CLIENT_ID",
  "client_secret": "sa_secret_OPTIONAL_FOR_PUBLIC_CLIENTS",
  "code": "AUTHORIZATION_CODE",
  "redirect_uri": "https://yourapp.com/callback",
  "code_verifier": "ORIGINAL_PKCE_CODE_VERIFIER"
}
```

**Respuesta:**

```json
{
  "access_token": "<ES256_ACCESS_JWT>",
  "token_type": "Bearer",
  "expires_in": 900,
  "id_token": "<ES256_ID_JWT>",
  "refresh_token": "<OPAQUE_ROTATING_REFRESH_TOKEN>",
  "scope": "openid profile email offline_access"
}
```

---

### 3. Refresh Tokens y Detección de Reutilización

Cuando se otorga `offline_access`, intercambia un refresh token por un nuevo par de tokens:

```http
POST https://api.verifik.co/oauth2/token
Content-Type: application/json
```

```json
{
  "grant_type": "refresh_token",
  "client_id": "sa_client_YOUR_CLIENT_ID",
  "refresh_token": "<CURRENT_REFRESH_TOKEN>"
}
```

Cada llamada de actualización **rota** el refresh token y marca el token anterior como consumido. Si se vuelve a reproducir un refresh token ya rotado, SmartAccess **revoca automáticamente toda la familia de refresh tokens y la `AuthSession` asociada** para contener el robo de tokens.

---

## Endpoints Estándar OIDC Adicionales

| Endpoint | Método | Auth | Propósito |
| --- | --- | --- | --- |
| `/oauth2/userinfo` | `GET`, `POST` | `Authorization: Bearer <access_token>` | Devuelve los claims OIDC estándar (`sub`, `email`, `email_verified`, `phone_number`, `phone_number_verified`, `name`) limitados al scope del token |
| `/oauth2/introspect` | `POST` | Credenciales de cliente | Introspección de tokens RFC 7662 (`{ active, sub, scope, exp, sid, amr, acr }`) |
| `/oauth2/revoke` | `POST` | Credenciales de cliente | Revocación de tokens RFC 7009 (revoca la familia de refresh tokens y la `AuthSession` vinculada) |
| `/oauth2/logout` | `GET`, `POST` | `id_token_hint` + `post_logout_redirect_uri` | Cierre de sesión iniciado por RP: revoca la `AuthSession` y redirige a una entrada registrada en `postLogoutRedirectUris` |

Todas las rutas `/oauth2/*` también cuentan con alias en `/v3/oauth2/*`.

---

## Administración de Clientes OAuth y JWKS para Operadores

Administra la configuración OIDC por proyecto de forma visual en la página de **Detalle de Proyecto SmartAccess** o programáticamente con un JWT de operador (`smartAccess:read` / `smartAccess:update`):

| Endpoint | Método | Descripción |
| --- | --- | --- |
| `/v3/oidc/clients/:projectFlowId` | `GET` | Obtiene la configuración OIDC (`clientId`, `redirectUris`, `postLogoutRedirectUris`, `allowedScopes`, `requirePkce`, URLs de descubrimiento y JWKS) |
| `/v3/oidc/clients/:projectFlowId` | `PUT` | Activa/desactiva OIDC, actualiza `redirectUris`, `postLogoutRedirectUris`, `allowedScopes`, `requirePkce`, `idTokenTtlSeconds`, `refreshTokenTtlSeconds` |
| `/v3/oidc/clients/:projectFlowId/rotate-secret` | `POST` | Genera o rota el `client_secret` confidencial (se muestra una sola vez; almacenado con hash SHA-256 en reposo) |
| `/v3/oidc/jwks/rotate` | `POST` | Genera una nueva clave de firma ES256 activa manteniendo las claves anteriores publicadas en `/.well-known/jwks.json` durante la ventana de transición |
