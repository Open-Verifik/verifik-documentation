---
id: core
title: "SDK Core (@verifik/access)"
sidebar_label: "SDK Core (@verifik/access)"
description: Cliente TypeScript sem dependências para SmartAccess OIDC + PKCE, JWKS ES256 offline, Passkeys WebAuthn, Step-Up Auth em 5 métodos, Sessões por autoatendimento e MFA TOTP
slug: /access/sdks/core
---

# SDK Core (`@verifik/access`)

`@verifik/access` é a base TypeScript sem dependências (`~9,2 KB` minificado + gzipped) para Navegador, Node.js `>= 18` e runtimes Edge. Todos os pacotes de framework (`@verifik/access-react`, `@verifik/access-nextjs`, `@verifik/access-angular`) são construídos sobre ele.

```bash
npm install @verifik/access
```

---

## 1. Inicialização do cliente e armazenamento de tokens

Configure `VerifikAccessClient` com os endpoints do seu projeto SmartAccess e um `StorageAdapter` opcional:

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
  // O padrão é MemoryTokenStore; SessionStorageTokenStore é seguro para SSR
  storage: new MemoryTokenStore(),
});
```

### Configuração (`VerifikAccessClientConfig`)

| Opção | Padrão | Descrição |
| --- | --- | --- |
| `baseUrl` | `"https://api.verifik.co"` | URL base da API Verifik |
| `accessAppUrl` | `"https://access.verifik.co"` | Origem da interface hospedada do SmartAccess (usada em `launchStepUp`) |
| `clientId` | — | `client_id` do OAuth 2.0 / OIDC |
| `clientSecret` | — | Segredo de cliente confidencial (apenas servidor/BFF; nunca envie para o navegador) |
| `redirectUri` | — | URL padrão de callback OAuth 2.0 |
| `issuer` | `baseUrl` | Claim `iss` OIDC esperada durante a verificação do JWT |
| `apiKey` | — | JWT opcional de operador para chamadas no servidor a `createChallenge`, `getChallenge` e `verifyProof` |
| `fetch` | `globalThis.fetch` | Implementação customizada de `fetch` |
| `storage` | `new MemoryTokenStore()` | Implementa `StorageAdapter` (`getItem`, `setItem`, `removeItem`) |
| `storagePrefix` | `"verifik:access:"` | Prefixo das chaves dentro de `storage` |
| `jwksCacheTtlMs` | `300_000` | TTL do cache (ms) para `JwksClient` |
| `crypto` | `globalThis.crypto` | Implementação customizada de Web Crypto |

### Adaptadores de armazenamento e helpers de token

- `MemoryTokenStore` — `Map` em memória (padrão; mais seguro contra persistência de tokens via XSS).
- `SessionStorageTokenStore` — Wrapper de `sessionStorage` seguro para SSR, que faz fallback para memória quando `sessionStorage` não está disponível.
- `StorageAdapter` — Interface `{ getItem, setItem, removeItem }` para stores personalizados.
- `client.getTokens()` / `client.setTokens(tokens)` — Lê ou sobrescreve o `StoredTokenSet` armazenado (`{ accessToken, tokenType, expiresAt?, refreshToken?, idToken?, scope? }`).

---

## 2. OIDC + PKCE (`S256`)

```ts
// 1. Gere a URL de autorização PKCE S256 e persista { state, nonce, codeVerifier }
const { url, state, nonce, codeVerifier } = await access.createAuthorizeUrl({
  scope: "openid profile email offline_access",
});
window.location.assign(url);

// 2. Valide state/nonce, troque o code, verifique o id_token ES256 e salve os tokens
const { tokens, idTokenClaims } = await access.handleCallback(window.location.href);

// 3. Renove tokens, busque UserInfo, revogue ou gere a URL de logout (RP-Initiated Logout)
const refreshed = await access.refreshTokens();
const userInfo = await access.getUserInfo();
await access.revokeToken(refreshed.refresh_token, "refresh_token");

const logoutUrl = access.buildLogoutUrl({
  idTokenHint: tokens.id_token,
  postLogoutRedirectUri: "https://your-app.example.com/",
});
```

Métodos OIDC disponíveis em `VerifikAccessClient`:
- `getDiscovery()` — Busca `/.well-known/openid-configuration`.
- `createAuthorizeUrl(options?)` — Aceita `redirectUri`, `scope`, `state`, `nonce`, `codeVerifier`, `prompt`, `loginHint`, `acrValues`, `extraParams` e `saveTransaction`.
- `handleCallback(callbackUrlOrParams, options?)` — Valida `state`, troca o código de autorização e verifica `id_token` via JWKS.
- `exchangeCode({ code, codeVerifier, redirectUri?, clientId?, clientSecret? })` — Troca de tokens em baixo nível.
- `refreshTokens(refreshToken?, options?)` — Rotaciona tokens (`{ persistTokens?, clientId?, clientSecret? }`).
- `revokeToken(token?, tokenTypeHint?)` — Revoga `"access_token"` ou `"refresh_token"`.
- `getUserInfo(accessToken?)` — Chama `/oauth2/userinfo`.
- `buildLogoutUrl(options?)` — Constrói a URL `/oauth2/logout` (`idTokenHint`, `postLogoutRedirectUri`, `state`).

---

## 3. Verificação offline de JWKS ES256 e JWT

Verifique `id_token`s OIDC e tokens de prova `verifik.step_up+jwt` offline usando Web Crypto (`ES256` / ECDSA P-256) com cache automático de JWKS e atualização ao encontrar `kid` desconhecido:

```ts
import {
  JwksClient,
  verifyJwt,
  verifyIdToken,
  verifyStepUpProofToken,
  computeActionHash,
  decodeJwt,
} from "@verifik/access";

// Via instância do cliente (usa client.jwks e client.issuer automaticamente)
const idClaims = await access.verifyIdToken(tokens.id_token!);

const stepUpClaims = await access.verifyStepUpProofToken(proofToken, {
  audience: "YOUR_PROJECT_ID",
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  requiredAcr: "aal2",
  allowSandbox: false, // Padrão fail-closed: rejeita provas sandbox: true com 403 sandbox_proof_rejected
});

// Ou de forma independente sem VerifikAccessClient
const jwks = new JwksClient({ jwksUri: "https://api.verifik.co/.well-known/jwks.json" });
const { header, claims } = await verifyJwt(tokens.id_token!, {
  jwksClient: jwks,
  issuer: "https://api.verifik.co",
  audience: "sa_client_YOUR_CLIENT_ID",
});
```

Helpers de JWT e hash exportados:
- `JwksClient` (`{ jwksUri, cacheTtlMs?, fetch?, crypto? }`)
- `verifyJwt(token, options)` · `client.verifyJwt(token, options?)`
- `verifyIdToken(idToken, options)` · `client.verifyIdToken(idToken, options?)`
- `verifyStepUpProofToken(proofToken, options)` · `client.verifyStepUpProofToken(proofToken, options?)`
- `decodeJwt(token)` — Helper de inspeção sem verificação de cabeçalho/claims (nunca confie em claims sem verificar a assinatura).
- `computeActionHash(actionType, actionMetadata?)` — Calcula o `actionHash` SHA-256 canônico determinístico idêntico ao motor Step-Up do backend da Verifik.

---

## 4. Passkeys WebAuthn

```ts
// Detecte recursos de mediação condicional antes de chamar navigator.credentials.get()
const caps = await access.getPasskeyCapabilities();

const authResult = await access.authenticateWithPasskey({
  projectId: "YOUR_PROJECT_ID",
  email: "alex@example.com",
  mediation: caps.conditionalGet ? "conditional" : "optional",
});

// Ciclo de vida de Passkey por autoatendimento (exige token de acesso do usuário final)
// Envie stepUpProof (no cabeçalho x-step-up-proof + corpo) quando retornar 403 step_up_required
await access.registerPasskey({ deviceName: "MacBook Pro", stepUpProof });
const { rpId, userId, credentials } = await access.listPasskeys();
await access.renamePasskey(credentials[0]._id, "Notebook de trabalho");
await access.deletePasskey(credentials[0]._id, { stepUpProof });
```

- `getPasskeyCapabilities()` encapsula `PublicKeyCredential.getClientCapabilities()` com segurança e retorna sinalizadores de capacidade como `conditionalGet`.
- Em falhas de asserção `404`, `authenticateWithPasskey()` chama `safeSignalUnknownCredential(serverRpId, credentialId)` para que navegadores e gerenciadores de senhas removam passkeys obsoletas.
- Helpers WebAuthn de baixo nível também exportados: `parseRequestOptionsFromJSON`, `parseCreationOptionsFromJSON`, `serializeCredential`, `safeSignalAllAcceptedCredentials`, `safeSignalUnknownCredential`.

---

## 5. Step-Up Auth em 5 métodos e `launchStepUp`

Oferece suporte a todos os 5 métodos de verificação (`"totp"`, `"passkey"`, `"face_liveness"`, `"human_id"`, `"kyc"`):

```ts
// 1. O backend operador cria um desafio vinculado à ação (exige apiKey / token do operador)
const challenge = await access.createChallenge({
  projectId: "YOUR_PROJECT_ID",
  authUserId: "AUTH_USER_ID",
  actionType: "wire_transfer",
  actionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  allowedMethods: ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  returnUrl: "https://your-app.example.com/smart-access-callback",
});

// 2. Opção A: UI hospedada em popup/redirecionamento (valida postMessage via validateOrigin)
const { proofToken } = await access.launchStepUp({
  challengeId: challenge.challengeId,
  mode: "popup",
});

// 2. Opção B: Conclusão direta via API (JWT do usuário final)
const inspected = await access.inspectChallenge(challenge.challengeId);
const passkeyOpts = await access.getPasskeyOptions(challenge.challengeId);
await access.completeChallenge(challenge.challengeId, { method: "totp", code: "123456" });
await access.completeChallenge(challenge.challengeId, { method: "face_liveness", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "human_id", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "kyc", documentNumber: "10000001" });

// 3. O backend operador verifica a prova no servidor (ou offline via verifyStepUpProofToken)
const verified = await access.verifyProof({
  proofToken,
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  allowSandbox: false, // Padrão fail-closed; passe true apenas em backends demo/teste explícitos
});

// 4. Desafio Step-Up de autoatendimento do usuário final (POST /v3/auth/step-up/self)
const selfChallenge = await access.createSelfChallenge("account.passkey.register");
const selfResult = await access.launchStepUp({ challengeId: selfChallenge.challengeId, mode: "popup" });
await access.registerPasskey({ deviceName: "Chave Trabalho", stepUpProof: selfResult.proofToken });
```

- `createSelfChallenge(actionType, options?, accessToken?)` — Chama `POST /v3/auth/step-up/self` (`{ action_type, methods?, returnUrl? }`) para ações de autoatendimento (`"account.sessions.revoke_all"`, `"account.passkey.register"`, `"account.passkey.delete"`).
- `getChallenge(challengeId, operatorToken?)` — Consulta o status do desafio (`pending`, `completed`, `expired`) e `sandbox?: boolean`.
- **Guarda Sandbox Fail-Closed (`allowSandbox`):** `verifyStepUpProofToken` e `verifyProof` usam `allowSandbox: false` por padrão e rejeitam provas `sandbox: true` com `VerifikAccessError(403, "sandbox_proof_rejected")`. `StepUpChallengeSummary`, `StepUpInspectResponse`, `StepUpCompleteResponse`, `VerifyStepUpProofResponse` e `LaunchStepUpResult` expõem `sandbox?: boolean`.
- **Regra do HumanID:** `"human_id"` abre o HumanID armazenado da pessoa conectada, então envie apenas a selfie ao vivo (`image` / `faceBase64` / `selfie`).
- Consulte [Métodos de verificação Step-Up](/verifik-pt/access/step-up-methods/) para ver cada payload de conclusão e código de erro.

---

## 6. Sessões por autoatendimento e MFA TOTP

Exige um token de usuário final autenticado (armazenado no `client` ou passado no último argumento `accessToken`):

### Sessões

- `listSessions(query?, accessToken?)` — Lista os `AuthSessionRecord`s do usuário (`{ status?, page?, limit?, sort? }`).
- `revokeSession(sessionId, reason?, accessToken?)` — Revoga uma sessão ativa.
- `revokeAllSessions(options?, accessToken?)` — Revoga sessões ativas (`{ excludeCurrent?, excludeSessionId?, reason?, stepUpProof? }`; envia `stepUpProof` no cabeçalho `x-step-up-proof` e no corpo).

### MFA TOTP

- `getMfaStatus(accessToken?)` — Retorna `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }`.
- `enrollTotp(accessToken?)` — Retorna `{ factorId, secret, otpauthUri, issuer, accountName }`.
- `confirmTotp(code, accessToken?)` — Confirma o cadastro, eleva a sessão para `aal2` e retorna `10` `recoveryCodes` de uso único.
- `verifyTotp(code, accessToken?)` — Verifica um código TOTP de 6 dígitos ou um código de recuperação de 8 caracteres.
- `disableTotp(code, accessToken?)` — Desativa o TOTP (bloqueado quando `mfaPolicy === "required"`).
- `regenerateRecoveryCodes(code, accessToken?)` — Emite 10 novos códigos de recuperação.

---

## 7. Segurança de origem, erros e utilitários Base64URL

- **`VerifikAccessError`:** Subclasse tipada de `Error` com `status: number`, `code: string`, `message: string`, `actionType?: string` opcional (extraído de respostas `403:step_up_required`) e `details?: unknown` opcional.
- **Segurança de origem e redirecionamento:**
  - `validateOrigin(candidate, allowedOrigins)` — Compara estritamente origens de `string`, `URL` ou `MessageEvent` contra origens confiáveis sem falsificação por substring/prefixo ou origens opacas `"null"`.
  - `normalizeOrigin(input)` — Extrai uma string de origem `http:` / `https:` normalizada ou `null`.
  - `isSafeRedirectUrl(candidate, allowedOrigins?)` — Permite caminhos relativos seguros iniciados por `/` (não `//` nem `/\`) ou URLs correspondentes a `allowedOrigins`.
- **Helpers Base64URL:** `toBase64Url`, `fromBase64Url`, `isUnpaddedBase64Url`, `randomBase64Url`, `sha256Base64Url`.
