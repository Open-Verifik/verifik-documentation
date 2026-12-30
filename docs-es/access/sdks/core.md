---
id: core
title: SDK Core (@verifik/access)
sidebar_label: "SDK Core (@verifik/access)"
description: Cliente TypeScript sin dependencias para SmartAccess OIDC + PKCE, JWKS ES256 sin conexión, Passkeys WebAuthn, Step-Up Auth en 5 métodos, Sesiones de autoservicio y MFA TOTP
slug: /acceso/sdks/core
---

# SDK Core (`@verifik/access`)

`@verifik/access` es la base TypeScript sin dependencias (`~9.2 KB` minificado + gzip) para Navegador, Node.js `>= 18` y runtimes Edge. Todos los paquetes de frameworks (`@verifik/access-react`, `@verifik/access-nextjs`, `@verifik/access-angular`) se construyen sobre este núcleo.

```bash
npm install @verifik/access
```

---

## 1. Inicialización del Cliente y Almacenamiento de Tokens

Configura `VerifikAccessClient` con los endpoints de tu proyecto SmartAccess y un `StorageAdapter` opcional:

```ts
import {
  VerifikAccessClient,
  MemoryTokenStore,
  SessionStorageTokenStore,
} from "@verifik/access";

const access = new VerifikAccessClient({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: "sa_client_YOUR_CLIENT_ID",
  redirectUri: "https://your-app.example.com/callback",
  // Por defecto usa MemoryTokenStore; SessionStorageTokenStore es seguro en SSR
  storage: new MemoryTokenStore(),
});
```

### Configuración (`VerifikAccessClientConfig`)

| Opción | Por Defecto | Descripción |
| --- | --- | --- |
| `baseUrl` | `"https://api.verifik.co"` | URL base de la API de Verifik |
| `accessAppUrl` | `"https://access.verifik.co"` | Origen de la interfaz alojada de SmartAccess (usado por `launchStepUp`) |
| `clientId` | — | `client_id` de OAuth 2.0 / OIDC |
| `clientSecret` | — | Secreto de cliente confidencial (solo servidor/BFF; nunca lo envíes al navegador) |
| `redirectUri` | — | URL de callback OAuth 2.0 por defecto |
| `issuer` | `baseUrl` | Claim `iss` esperado de OIDC durante la verificación JWT |
| `apiKey` | — | JWT opcional de operador para llamadas de servidor como `createChallenge`, `getChallenge` y `verifyProof` |
| `fetch` | `globalThis.fetch` | Implementación personalizada de `fetch` |
| `storage` | `new MemoryTokenStore()` | Implementa `StorageAdapter` (`getItem`, `setItem`, `removeItem`) |
| `storagePrefix` | `"verifik:access:"` | Prefijo de claves dentro de `storage` |
| `jwksCacheTtlMs` | `300_000` | TTL de caché (ms) para `JwksClient` |
| `crypto` | `globalThis.crypto` | Implementación personalizada de Web Crypto |

### Adaptadores de Almacenamiento y Helpers de Tokens

- `MemoryTokenStore` — `Map` en memoria (por defecto; la opción más segura frente a persistencia XSS de tokens).
- `SessionStorageTokenStore` — Envoltorio seguro en SSR sobre `sessionStorage` que hace fallback a memoria cuando `sessionStorage` no está disponible.
- `StorageAdapter` — Interfaz `{ getItem, setItem, removeItem }` para almacenes personalizados.
- `client.getTokens()` / `client.setTokens(tokens)` — Lee o sobrescribe el `StoredTokenSet` guardado (`{ accessToken, tokenType, expiresAt?, refreshToken?, idToken?, scope? }`).

---

## 2. OIDC + PKCE (`S256`)

```ts
// 1. Genera la URL de autorización PKCE S256 y guarda { state, nonce, codeVerifier }
const { url, state, nonce, codeVerifier } = await access.createAuthorizeUrl({
  scope: "openid profile email offline_access",
});
window.location.assign(url);

// 2. Valida state/nonce, intercambia el código, verifica el id_token ES256 y guarda tokens
const { tokens, idTokenClaims } = await access.handleCallback(window.location.href);

// 3. Refresca, consulta UserInfo, revoca o construye URL de cierre de sesión iniciado por RP
const refreshed = await access.refreshTokens();
const userInfo = await access.getUserInfo();
await access.revokeToken(refreshed.refresh_token, "refresh_token");

const logoutUrl = access.buildLogoutUrl({
  idTokenHint: tokens.id_token,
  postLogoutRedirectUri: "https://your-app.example.com/",
});
```

Métodos OIDC disponibles en `VerifikAccessClient`:
- `getDiscovery()` — Obtiene `/.well-known/openid-configuration`.
- `createAuthorizeUrl(options?)` — Soporta `redirectUri`, `scope`, `state`, `nonce`, `codeVerifier`, `prompt`, `loginHint`, `acrValues`, `extraParams`, `saveTransaction`.
- `handleCallback(callbackUrlOrParams, options?)` — Valida `state`, intercambia el código de autorización y verifica `id_token` mediante JWKS.
- `exchangeCode({ code, codeVerifier, redirectUri?, clientId?, clientSecret? })` — Intercambio de código de bajo nivel.
- `refreshTokens(refreshToken?, options?)` — Rota tokens (`{ persistTokens?, clientId?, clientSecret? }`).
- `revokeToken(token?, tokenTypeHint?)` — Revoca `"access_token"` o `"refresh_token"`.
- `getUserInfo(accessToken?)` — Llama a `/oauth2/userinfo`.
- `buildLogoutUrl(options?)` — Construye la URL de `/oauth2/logout` (`idTokenHint`, `postLogoutRedirectUri`, `state`).

---

## 3. Verificación Sin Conexión de JWKS ES256 y JWT

Verifica `id_token`s de OIDC y tokens de prueba Step-Up `verifik.step_up+jwt` sin conexión usando Web Crypto (`ES256` / ECDSA P-256) con caché automática de JWKS y refresco ante `kid` desconocido:

```ts
import {
  JwksClient,
  verifyJwt,
  verifyIdToken,
  verifyStepUpProofToken,
  computeActionHash,
  decodeJwt,
} from "@verifik/access";

// Mediante la instancia del cliente (usa client.jwks y client.issuer automáticamente)
const idClaims = await access.verifyIdToken(tokens.id_token!);

const stepUpClaims = await access.verifyStepUpProofToken(proofToken, {
  audience: "YOUR_PROJECT_ID",
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  requiredAcr: "aal2",
  allowSandbox: false, // Por defecto fail-closed: rechaza pruebas sandbox: true con 403 sandbox_proof_rejected
});

// O de forma independiente sin VerifikAccessClient
const jwks = new JwksClient({ jwksUri: "https://api.verifik.co/.well-known/jwks.json" });
const { header, claims } = await verifyJwt(tokens.id_token!, {
  jwksClient: jwks,
  issuer: "https://api.verifik.co",
  audience: "sa_client_YOUR_CLIENT_ID",
});
```

Helpers de JWT y hashing exportados:
- `JwksClient` (`{ jwksUri, cacheTtlMs?, fetch?, crypto? }`)
- `verifyJwt(token, options)` · `client.verifyJwt(token, options?)`
- `verifyIdToken(idToken, options)` · `client.verifyIdToken(idToken, options?)`
- `verifyStepUpProofToken(proofToken, options)` · `client.verifyStepUpProofToken(proofToken, options?)`
- `decodeJwt(token)` — Helper de inspección sin verificar encabezado/claims (nunca confíes en los claims sin verificación criptográfica).
- `computeActionHash(actionType, actionMetadata?)` — Calcula el `actionHash` SHA-256 canónico determinístico idéntico al motor Step-Up de Verifik.

---

## 4. Passkeys WebAuthn

```ts
// Detecta mediación condicional antes de llamar a navigator.credentials.get()
const caps = await access.getPasskeyCapabilities();

const authResult = await access.authenticateWithPasskey({
  projectId: "YOUR_PROJECT_ID",
  email: "alex@example.com",
  mediation: caps.conditionalGet ? "conditional" : "optional",
});

// Ciclo de vida de Passkeys en autoservicio (requiere token de acceso del usuario autenticado)
// Envía stepUpProof (en header x-step-up-proof + body) cuando se devuelva 403 step_up_required
await access.registerPasskey({ deviceName: "MacBook Pro", stepUpProof });
const { rpId, userId, credentials } = await access.listPasskeys();
await access.renamePasskey(credentials[0]._id, "Portátil Trabajo");
await access.deletePasskey(credentials[0]._id, { stepUpProof });
```

- `getPasskeyCapabilities()` envuelve de forma segura `PublicKeyCredential.getClientCapabilities()` y devuelve indicadores como `conditionalGet`.
- Ante fallos `404` de aserción, `authenticateWithPasskey()` invoca `safeSignalUnknownCredential(serverRpId, credentialId)` para que navegadores y gestores de contraseñas depuren passkeys eliminados.
- Helpers WebAuthn de bajo nivel exportados: `parseRequestOptionsFromJSON`, `parseCreationOptionsFromJSON`, `serializeCredential`, `safeSignalAllAcceptedCredentials`, `safeSignalUnknownCredential`.

---

## 5. Step-Up Auth en 5 Métodos y `launchStepUp`

Soporta los 5 métodos de verificación (`"totp"`, `"passkey"`, `"face_liveness"`, `"human_id"`, `"kyc"`):

```ts
// 1. Backend del operador crea un desafío vinculado a la acción (requiere apiKey / token de operador)
const challenge = await access.createChallenge({
  projectId: "YOUR_PROJECT_ID",
  authUserId: "AUTH_USER_ID",
  actionType: "wire_transfer",
  actionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  allowedMethods: ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  returnUrl: "https://your-app.example.com/smart-access-callback",
});

// 2. Opción A: Interfaz alojada en popup o redirección (valida postMessage con validateOrigin)
const { proofToken } = await access.launchStepUp({
  challengeId: challenge.challengeId,
  mode: "popup",
});

// 2. Opción B: Finalización directa por API (JWT de usuario final)
const inspected = await access.inspectChallenge(challenge.challengeId);
const passkeyOpts = await access.getPasskeyOptions(challenge.challengeId);
await access.completeChallenge(challenge.challengeId, { method: "totp", code: "123456" });
await access.completeChallenge(challenge.challengeId, { method: "face_liveness", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "human_id", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "kyc", documentNumber: "10000001" });

// 3. Backend del operador verifica la prueba en servidor (o sin conexión vía verifyStepUpProofToken)
const verified = await access.verifyProof({
  proofToken,
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  allowSandbox: false, // Por defecto fail-closed; pasa true solo en backends demo/prueba explícitos
});

// 4. Desafío Step-Up de autoservicio para usuario final (POST /v3/auth/step-up/self)
const selfChallenge = await access.createSelfChallenge("account.passkey.register");
const selfResult = await access.launchStepUp({ challengeId: selfChallenge.challengeId, mode: "popup" });
await access.registerPasskey({ deviceName: "Llave Trabajo", stepUpProof: selfResult.proofToken });
```

- `createSelfChallenge(actionType, options?, accessToken?)` — Llama a `POST /v3/auth/step-up/self` para acciones de autoservicio (`"account.sessions.revoke_all"`, `"account.passkey.register"`, `"account.passkey.delete"`).
- `getChallenge(challengeId, operatorToken?)` — Consulta el estado del desafío (`pending`, `completed`, `expired`) y `sandbox?: boolean`.
- **Guardia Sandbox Fail-Closed (`allowSandbox`):** `verifyStepUpProofToken` y `verifyProof` usan `allowSandbox: false` por defecto y rechazan pruebas `sandbox: true` con `VerifikAccessError(403, "sandbox_proof_rejected")`. `StepUpChallengeSummary`, `StepUpInspectResponse`, `StepUpCompleteResponse`, `VerifyStepUpProofResponse` y `LaunchStepUpResult` exponen `sandbox?: boolean`.
- **Regla de HumanID:** `"human_id"` abre el HumanID almacenado de la persona que inició sesión, así que envía solo la selfie en vivo (`image` / `faceBase64` / `selfie`).
- Consulta [Métodos de Verificación Step-Up](/verifik-es/acceso/metodos-step-up) para revisar cada payload de finalización y código de error.

---

## 6. Sesiones de Autoservicio y MFA TOTP

Requiere un token de usuario final autenticado (almacenado en `client` o enviado como argumento final `accessToken`):

### Sesiones

- `listSessions(query?, accessToken?)` — Lista los registros `AuthSessionRecord` del usuario (`{ status?, page?, limit?, sort? }`).
- `revokeSession(sessionId, reason?, accessToken?)` — Revoca una sesión activa.
- `revokeAllSessions(options?, accessToken?)` — Revoca sesiones activas (`{ excludeCurrent?, excludeSessionId?, reason?, stepUpProof? }`; envía `stepUpProof` en header `x-step-up-proof` y en el cuerpo).

### MFA TOTP

- `getMfaStatus(accessToken?)` — Devuelve `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }`.
- `enrollTotp(accessToken?)` — Devuelve `{ factorId, secret, otpauthUri, issuer, accountName }`.
- `confirmTotp(code, accessToken?)` — Confirma el registro, eleva la sesión a `aal2` y devuelve `10` `recoveryCodes` de un solo uso.
- `verifyTotp(code, accessToken?)` — Verifica un código TOTP de 6 dígitos o un código de recuperación de 8 caracteres.
- `disableTotp(code, accessToken?)` — Desactiva TOTP (bloqueado si `mfaPolicy === "required"`).
- `regenerateRecoveryCodes(code, accessToken?)` — Emite 10 nuevos códigos de recuperación.

---

## 7. Seguridad de Orígenes, Errores y Utilidades Base64URL

- **`VerifikAccessError`:** Subclase tipada de `Error` con `status: number`, `code: string`, `message: string`, `actionType?: string` opcional (poblado en respuestas `403:step_up_required`) y `details?: unknown` opcional.
- **Seguridad de Orígenes y Redirecciones:**
  - `validateOrigin(candidate, allowedOrigins)` — Compara estrictamente orígenes `string`, `URL` o `MessageEvent` contra orígenes de confianza sin suplantación por prefijo/subcadena ni orígenes opacos `"null"`.
  - `normalizeOrigin(input)` — Extrae un origen normalizado `http:` / `https:` o devuelve `null`.
  - `isSafeRedirectUrl(candidate, allowedOrigins?)` — Permite rutas relativas seguras que comienzan con `/` (no `//` ni `/\`) o URLs que coinciden con `allowedOrigins`.
- **Helpers Base64URL:** `toBase64Url`, `fromBase64Url`, `isUnpaddedBase64Url`, `randomBase64Url`, `sha256Base64Url`.
