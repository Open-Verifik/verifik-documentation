---
id: oidc-and-jwks
title: OAuth 2.0 / OIDC et JWKS ES256
sidebar_label: "OAuth 2.0 / OIDC et JWKS ES256"
description: Intégrez SmartAccess en tant que fournisseur OpenID Connect conforme aux standards avec signature JWT asymétrique ES256, PKCE S256 et rotation des jetons de rafraîchissement
slug: /access/oidc-and-jwks
---

# OAuth 2.0 / OIDC et JWKS ES256

SmartAccess agit comme un **fournisseur OAuth 2.0 / OpenID Connect (OIDC)** conforme aux standards, permettant à toute application web, mobile ou backend (NextAuth, Auth.js, fédération Auth0/Okta, Passport, Spring Security ou clients personnalisés) d'authentifier les utilisateurs avec Verifik et de vérifier hors ligne les jetons d'identité asymétriques **ES256** (`P-256`) via JWKS.

---

## Découverte et clés publiques (JWKS)

Toute intégration SmartAccess OIDC démarre avec le document de découverte OpenID standard et le jeu de clés JSON Web (JWKS) ES256 tournantes :

| Endpoint | Méthode | Description |
| --- | --- | --- |
| `/.well-known/openid-configuration` | `GET` | Métadonnées standard de découverte OIDC (également disponibles sur `/v3/oidc/.well-known/openid-configuration`) |
| `/.well-known/jwks.json` | `GET` | Clés publiques de signature EC (`P-256`, `alg: "ES256"`) (également disponibles sur `/v3/oidc/.well-known/jwks.json`) |

```bash
curl -s https://api.verifik.co/.well-known/openid-configuration | jq .
```

### Vérification des jetons d'identité via JWKS (Node.js)

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifySmartAccessIdToken(idToken, expectedClientId) {
  const { payload } = await jwtVerify(idToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: expectedClientId,
    algorithms: ["ES256"],
  });

  // payload.sub -> ID AuthUser
  // payload.amr -> par ex. ["ema", "otp"] ou ["hwk", "uv"]
  // payload.acr -> "aal1" ou "aal2"
  return payload;
}
```

---

## Flux Authorization Code avec PKCE (`S256`)

PKCE (`code_challenge_method=S256`) est **imposé par défaut** (`requirePkce: true`) pour les SPA/applications mobiles publiques comme pour les clients serveur confidentiels.

### 1. Rediriger l'utilisateur vers `/oauth2/authorize`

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

SmartAccess redirige l'utilisateur vers l'interface de connexion hébergée (`access.verifik.co/sign-in/<projectId>?oidc_req=<requestId>`). Une fois l'authentification terminée (ainsi que la MFA TOTP ou le step-up biométrique requis le cas échéant), l'interface finalise l'autorisation via :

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

> Si `mfaPolicy` vaut `"required"` ou si l'utilisateur a activé la MFA TOTP sans avoir encore validé le second facteur (`mfaPending: true`), `/oauth2/authorize/complete` rejette avec **`403` (`mfa_required`)** jusqu'à ce que la vérification TOTP élève la session à `acr: "aal2"`.

En cas de succès, le navigateur redirige vers `redirect_uri?code=<AUTH_CODE>&state=<STATE>`.

---

### 2. Échanger le code d'autorisation contre des jetons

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

**Réponse :**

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

### 3. Jetons de rafraîchissement et détection de réutilisation

Lorsque `offline_access` est accordé, échangez un jeton de rafraîchissement contre une nouvelle paire de jetons :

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

Chaque appel de rafraîchissement **effectue la rotation** du jeton et marque le précédent comme consommé. Si un jeton déjà remplacé est rejoué, SmartAccess **révoque automatiquement toute la famille de jetons et l'`AuthSession` associée** afin de contenir tout vol de jeton.

---

## Endpoints OIDC complémentaires standard

| Endpoint | Méthode | Authentification | Objectif |
| --- | --- | --- | --- |
| `/oauth2/userinfo` | `GET`, `POST` | `Authorization: Bearer <access_token>` | Renvoie les revendications OIDC standard (`sub`, `email`, `email_verified`, `phone_number`, `phone_number_verified`, `name`) liées à la portée du jeton |
| `/oauth2/introspect` | `POST` | Identifiants client | Introspection de jeton RFC 7662 (`{ active, sub, scope, exp, sid, amr, acr }`) |
| `/oauth2/revoke` | `POST` | Identifiants client | Révocation de jeton RFC 7009 (révoque la famille de jetons de rafraîchissement et l'`AuthSession` liée) |
| `/oauth2/logout` | `GET`, `POST` | `id_token_hint` + `post_logout_redirect_uri` | RP-Initiated Logout — révoque l'`AuthSession` et redirige vers une entrée enregistrée dans `postLogoutRedirectUris` |

Toutes les routes `/oauth2/*` possèdent également des alias `/v3/oauth2/*`.

---

## Gestion opérateur des clients OAuth et JWKS

Administrez les paramètres OIDC par projet visuellement dans la page **SmartAccess Project Detail** ou par programmation avec un JWT opérateur (`smartAccess:read` / `smartAccess:update`) :

| Endpoint | Méthode | Description |
| --- | --- | --- |
| `/v3/oidc/clients/:projectFlowId` | `GET` | Récupère la configuration OIDC (`clientId`, `redirectUris`, `postLogoutRedirectUris`, `allowedScopes`, `requirePkce`, URL de découverte et JWKS) |
| `/v3/oidc/clients/:projectFlowId` | `PUT` | Active/désactive OIDC, met à jour `redirectUris`, `postLogoutRedirectUris`, `allowedScopes`, `requirePkce`, `idTokenTtlSeconds`, `refreshTokenTtlSeconds` |
| `/v3/oidc/clients/:projectFlowId/rotate-secret` | `POST` | Génère ou fait tourner le `client_secret` confidentiel (affiché une seule fois ; stocké haché en SHA-256) |
| `/v3/oidc/jwks/rotate` | `POST` | Génère une nouvelle clé de signature ES256 active tout en conservant les clés précédentes publiées dans `/.well-known/jwks.json` durant la période de chevauchement |
