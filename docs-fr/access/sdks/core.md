---
id: core
title: "SDK Core (@verifik/access)"
sidebar_label: "SDK Core (@verifik/access)"
description: Client TypeScript sans dépendance pour SmartAccess OIDC + PKCE, JWKS ES256 hors ligne, Passkeys WebAuthn, Step-Up Auth 5 méthodes, sessions libre-service et MFA TOTP
slug: /access/sdks/core
---

# SDK Core (`@verifik/access`)

`@verifik/access` est le socle TypeScript sans dépendance (`~9,2 Ko` minifié + gzippé) pour Navigateur, Node.js >= 18 et Edge. Tous les packages de frameworks (`@verifik/access-react`, `@verifik/access-nextjs`, `@verifik/access-angular`) reposent dessus.

```bash
npm install @verifik/access
```

---

## 1. Initialisation du client et stockage des jetons

Configurez `VerifikAccessClient` avec les endpoints de votre projet SmartAccess et un `StorageAdapter` optionnel :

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
  // MemoryTokenStore par défaut ; SessionStorageTokenStore est sûr pour le SSR
  storage: new MemoryTokenStore(),
});
```

### Configuration (`VerifikAccessClientConfig`)

| Option | Valeur par défaut | Description |
| --- | --- | --- |
| `baseUrl` | `"https://api.verifik.co"` | URL de base de l'API Verifik |
| `accessAppUrl` | `"https://access.verifik.co"` | Origine de l'interface hébergée SmartAccess (utilisée par `launchStepUp`) |
| `clientId` | — | `client_id` OAuth 2.0 / OIDC |
| `clientSecret` | — | Secret client confidentiel (serveur/BFF uniquement ; ne jamais exposer côté navigateur) |
| `redirectUri` | — | URL de callback OAuth 2.0 par défaut |
| `issuer` | `baseUrl` | Revendication `iss` OIDC attendue lors de la vérification JWT |
| `apiKey` | — | JWT opérateur optionnel pour `createChallenge`, `getChallenge` et `verifyProof` côté serveur |
| `fetch` | `globalThis.fetch` | Implémentation `fetch` personnalisée |
| `storage` | `new MemoryTokenStore()` | Implémente `StorageAdapter` (`getItem`, `setItem`, `removeItem`) |
| `storagePrefix` | `"verifik:access:"` | Préfixe des clés dans `storage` |
| `jwksCacheTtlMs` | `300_000` | Durée de cache (ms) pour `JwksClient` |
| `crypto` | `globalThis.crypto` | Implémentation Web Crypto personnalisée |

### Adaptateurs de stockage et assistants de jetons

- `MemoryTokenStore` — `Map` en mémoire (par défaut ; protection maximale contre la persistance de jetons exposés au XSS).
- `SessionStorageTokenStore` — Enveloppe `sessionStorage` compatible SSR qui bascule en mémoire si `sessionStorage` est indisponible.
- `StorageAdapter` — Interface `{ getItem, setItem, removeItem }` pour vos propres adaptateurs.
- `client.getTokens()` / `client.setTokens(tokens)` — Lit ou remplace le `StoredTokenSet` stocké (`{ accessToken, tokenType, expiresAt?, refreshToken?, idToken?, scope? }`).

---

## 2. OIDC + PKCE (`S256`)

```ts
// 1. Générer l'URL d'autorisation PKCE S256 et persister { state, nonce, codeVerifier }
const { url, state, nonce, codeVerifier } = await access.createAuthorizeUrl({
  scope: "openid profile email offline_access",
});
window.location.assign(url);

// 2. Valider state/nonce, échanger le code, vérifier id_token ES256 et stocker les jetons
const { tokens, idTokenClaims } = await access.handleCallback(window.location.href);

// 3. Rafraîchir, récupérer UserInfo, révoquer ou construire l'URL RP-Initiated Logout
const refreshed = await access.refreshTokens();
const userInfo = await access.getUserInfo();
await access.revokeToken(refreshed.refresh_token, "refresh_token");

const logoutUrl = access.buildLogoutUrl({
  idTokenHint: tokens.id_token,
  postLogoutRedirectUri: "https://your-app.example.com/",
});
```

Méthodes OIDC disponibles sur `VerifikAccessClient` :
- `getDiscovery()` — Récupère `/.well-known/openid-configuration`.
- `createAuthorizeUrl(options?)` — Accepte `redirectUri`, `scope`, `state`, `nonce`, `codeVerifier`, `prompt`, `loginHint`, `acrValues`, `extraParams`, `saveTransaction`.
- `handleCallback(callbackUrlOrParams, options?)` — Valide `state`, échange le code d'autorisation et vérifie `id_token` via JWKS.
- `exchangeCode({ code, codeVerifier, redirectUri?, clientId?, clientSecret? })` — Échange de jeton bas niveau.
- `refreshTokens(refreshToken?, options?)` — Effectue la rotation des jetons (`{ persistTokens?, clientId?, clientSecret? }`).
- `revokeToken(token?, tokenTypeHint?)` — Révoque `"access_token"` ou `"refresh_token"`.
- `getUserInfo(accessToken?)` — Appelle `/oauth2/userinfo`.
- `buildLogoutUrl(options?)` — Construit l'URL `/oauth2/logout` (`idTokenHint`, `postLogoutRedirectUri`, `state`).

---

## 3. JWKS ES256 hors ligne et vérification JWT

Vérifiez hors ligne les jetons `id_token` OIDC et les preuves Step-Up `verifik.step_up+jwt` via Web Crypto (`ES256` / ECDSA P-256) avec mise en cache JWKS automatique et rafraîchissement sur `kid` inconnu :

```ts
import {
  JwksClient,
  verifyJwt,
  verifyIdToken,
  verifyStepUpProofToken,
  computeActionHash,
  decodeJwt,
} from "@verifik/access";

// Via l'instance client (utilise automatiquement client.jwks et client.issuer)
const idClaims = await access.verifyIdToken(tokens.id_token!);

const stepUpClaims = await access.verifyStepUpProofToken(proofToken, {
  audience: "YOUR_PROJECT_ID",
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  requiredAcr: "aal2",
  allowSandbox: false, // Par défaut fail-closed : rejette les preuves sandbox: true avec 403 sandbox_proof_rejected
});

// Ou en mode autonome sans VerifikAccessClient
const jwks = new JwksClient({ jwksUri: "https://api.verifik.co/.well-known/jwks.json" });
const { header, claims } = await verifyJwt(tokens.id_token!, {
  jwksClient: jwks,
  issuer: "https://api.verifik.co",
  audience: "sa_client_YOUR_CLIENT_ID",
});
```

Assistants JWT et de hachage exportés :
- `JwksClient` (`{ jwksUri, cacheTtlMs?, fetch?, crypto? }`)
- `verifyJwt(token, options)` · `client.verifyJwt(token, options?)`
- `verifyIdToken(idToken, options)` · `client.verifyIdToken(idToken, options?)`
- `verifyStepUpProofToken(proofToken, options)` · `client.verifyStepUpProofToken(proofToken, options?)`
- `decodeJwt(token)` — Assistant d'inspection non vérifiée de l'en-tête et des revendications (ne jamais faire confiance aux revendications sans vérification).
- `computeActionHash(actionType, actionMetadata?)` — Calcul canonique déterministe SHA-256 de `actionHash` identique au moteur Step-Up backend de Verifik.

---

## 4. Passkeys WebAuthn

```ts
// Détecter la médiation conditionnelle avant d'appeler navigator.credentials.get()
const caps = await access.getPasskeyCapabilities();

const authResult = await access.authenticateWithPasskey({
  projectId: "YOUR_PROJECT_ID",
  email: "alex@example.com",
  mediation: caps.conditionalGet ? "conditional" : "optional",
});

// Cycle de vie Passkey en libre-service (requiert un access token utilisateur connecté)
// Passez stepUpProof (envoyé dans l'en-tête x-step-up-proof + corps) si 403 step_up_required est renvoyé
await access.registerPasskey({ deviceName: "MacBook Pro", stepUpProof });
const { rpId, userId, credentials } = await access.listPasskeys();
await access.renamePasskey(credentials[0]._id, "Work Laptop");
await access.deletePasskey(credentials[0]._id, { stepUpProof });
```

- `getPasskeyCapabilities()` encapsule `PublicKeyCredential.getClientCapabilities()` de façon sûre et renvoie les indicateurs de capacité tels que `conditionalGet`.
- En cas d'échec d'assertion `404`, `authenticateWithPasskey()` appelle `safeSignalUnknownCredential(serverRpId, credentialId)` afin que les navigateurs et gestionnaires de mots de passe nettoient les Passkeys obsolètes.
- Assistants WebAuthn bas niveau également exportés : `parseRequestOptionsFromJSON`, `parseCreationOptionsFromJSON`, `serializeCredential`, `safeSignalAllAcceptedCredentials`, `safeSignalUnknownCredential`.

---

## 5. Authentification Step-Up 5 méthodes et `launchStepUp`

Prend en charge les 5 méthodes de vérification (`"totp"`, `"passkey"`, `"face_liveness"`, `"human_id"`, `"kyc"`) :

```ts
// 1. Le backend opérateur crée un défi lié à l'action (requiert apiKey / jeton opérateur)
const challenge = await access.createChallenge({
  projectId: "YOUR_PROJECT_ID",
  authUserId: "AUTH_USER_ID",
  actionType: "wire_transfer",
  actionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  allowedMethods: ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  returnUrl: "https://your-app.example.com/smart-access-callback",
});

// 2. Option A : Interface popup/redirection hébergée (valide postMessage via validateOrigin)
const { proofToken } = await access.launchStepUp({
  challengeId: challenge.challengeId,
  mode: "popup",
});

// 2. Option B : Finalisation directe par API (JWT utilisateur final)
const inspected = await access.inspectChallenge(challenge.challengeId);
const passkeyOpts = await access.getPasskeyOptions(challenge.challengeId);
await access.completeChallenge(challenge.challengeId, { method: "totp", code: "123456" });
await access.completeChallenge(challenge.challengeId, { method: "face_liveness", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "human_id", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "kyc", documentNumber: "10000001" });

// 3. Le backend opérateur vérifie la preuve côté serveur (ou hors ligne via verifyStepUpProofToken)
const verified = await access.verifyProof({
  proofToken,
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  allowSandbox: false, // Par défaut fail-closed ; passez true uniquement sur des backends démo/test explicites
});

// 4. Défi Step-Up libre-service utilisateur final (POST /v3/auth/step-up/self)
const selfChallenge = await access.createSelfChallenge("account.passkey.register");
const selfResult = await access.launchStepUp({ challengeId: selfChallenge.challengeId, mode: "popup" });
await access.registerPasskey({ deviceName: "Clé Travail", stepUpProof: selfResult.proofToken });
```

- `createSelfChallenge(actionType, options?, accessToken?)` — Appelle `POST /v3/auth/step-up/self` (`{ action_type, methods?, returnUrl? }`) pour les actions libre-service (`"account.sessions.revoke_all"`, `"account.passkey.register"`, `"account.passkey.delete"`).
- `getChallenge(challengeId, operatorToken?)` — Interroge le statut du défi (`pending`, `completed`, `expired`) et `sandbox?: boolean`.
- **Garde Sandbox Fail-Closed (`allowSandbox`) :** `verifyStepUpProofToken` et `verifyProof` utilisent `allowSandbox: false` par défaut et rejettent les preuves `sandbox: true` avec `VerifikAccessError(403, "sandbox_proof_rejected")`. `StepUpChallengeSummary`, `StepUpInspectResponse`, `StepUpCompleteResponse`, `VerifyStepUpProofResponse` et `LaunchStepUpResult` exposent tous `sandbox?: boolean`.
- **Règle HumanID :** `"human_id"` ouvre le HumanID stocké de la personne connectée : envoyez uniquement le selfie en direct (`image` / `faceBase64` / `selfie`).
- Consultez [Méthodes de vérification Step-Up](/verifik-fr/access/step-up-methods) pour chaque charge utile de finalisation et code d'erreur.

---

## 6. Sessions libre-service et MFA TOTP

Requiert un jeton utilisateur final connecté (stocké dans `client` ou passé en dernier argument `accessToken`) :

### Sessions

- `listSessions(query?, accessToken?)` — Liste les `AuthSessionRecord` de l'appelant (`{ status?, page?, limit?, sort? }`).
- `revokeSession(sessionId, reason?, accessToken?)` — Révoque une session active.
- `revokeAllSessions(options?, accessToken?)` — Révoque les sessions actives (`{ excludeCurrent?, excludeSessionId?, reason?, stepUpProof? }` ; envoie `stepUpProof` dans l'en-tête `x-step-up-proof` et le corps).

### MFA TOTP

- `getMfaStatus(accessToken?)` — Renvoie `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }`.
- `enrollTotp(accessToken?)` — Renvoie `{ factorId, secret, otpauthUri, issuer, accountName }`.
- `confirmTotp(code, accessToken?)` — Confirme l'inscription, élève la session à `aal2` et renvoie `10` codes de récupération à usage unique (`recoveryCodes`).
- `verifyTotp(code, accessToken?)` — Vérifie un code TOTP à 6 chiffres ou un code de récupération à 8 caractères.
- `disableTotp(code, accessToken?)` — Désactive TOTP (bloqué si `mfaPolicy === "required"`).
- `regenerateRecoveryCodes(code, accessToken?)` — Émet 10 nouveaux codes de récupération.

---

## 7. Sécurité d'origine, erreurs et utilitaires Base64URL

- **`VerifikAccessError` :** Sous-classe typée d'`Error` avec `status: number`, `code: string`, `message: string`, `actionType?: string` optionnel (extrait des réponses `403:step_up_required`) et `details?: unknown` optionnel.
- **Sécurité des origines et redirections :**
  - `validateOrigin(candidate, allowedOrigins)` — Compare strictement des origines `string`, `URL` ou `MessageEvent` aux origines de confiance sans usurpation par sous-chaîne/préfixe ni origine opaque `"null"`.
  - `normalizeOrigin(input)` — Extrait une chaîne d'origine `http:` / `https:` normalisée ou `null`.
  - `isSafeRedirectUrl(candidate, allowedOrigins?)` — Autorise les chemins relatifs `/` sûrs (hors `//` ou `/\`) ou les URL correspondant à `allowedOrigins`.
- **Assistants Base64URL :** `toBase64Url`, `fromBase64Url`, `isUnpaddedBase64Url`, `randomBase64Url`, `sha256Base64Url`.
