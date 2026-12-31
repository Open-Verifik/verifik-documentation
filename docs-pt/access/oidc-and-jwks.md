---
id: oidc-and-jwks
title: OAuth 2.0 / OIDC e JWKS ES256
sidebar_label: "OAuth 2.0 / OIDC e JWKS ES256"
description: Integre o SmartAccess como um Provedor OpenID Connect em conformidade com os padrões, com assinatura JWT assimétrica ES256, PKCE S256 e rotação de refresh tokens
slug: /access/oidc-and-jwks
---

# OAuth 2.0 / OIDC e JWKS ES256

O SmartAccess atua como um **Provedor OAuth 2.0 / OpenID Connect (OIDC)** em conformidade com os padrões, permitindo que qualquer aplicação web, mobile ou backend (NextAuth, Auth.js, federação Auth0/Okta, Passport, Spring Security ou clientes próprios) autentique usuários com a Verifik e valide tokens de ID assimétricos **ES256** (`P-256`) offline via JWKS.

---

## Descoberta e chaves públicas (JWKS)

Toda integração OIDC do SmartAccess parte do documento padrão de descoberta OpenID e do conjunto rotativo de chaves JSON Web Key Set ES256:

| Endpoint | Método | Descrição |
| --- | --- | --- |
| `/.well-known/openid-configuration` | `GET` | Metadados padrão de descoberta OIDC (também disponível em `/v3/oidc/.well-known/openid-configuration`) |
| `/.well-known/jwks.json` | `GET` | Chaves públicas de assinatura EC (`P-256`, `alg: "ES256"`) (também disponível em `/v3/oidc/.well-known/jwks.json`) |

```bash
curl -s https://api.verifik.co/.well-known/openid-configuration | jq .
```

### Verificação de ID Tokens com JWKS (Node.js)

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifySmartAccessIdToken(idToken, expectedClientId) {
  const { payload } = await jwtVerify(idToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: expectedClientId,
    algorithms: ["ES256"],
  });

  // payload.sub -> ID do AuthUser
  // payload.amr -> ex.: ["ema", "otp"] ou ["hwk", "uv"]
  // payload.acr -> "aal1" ou "aal2"
  return payload;
}
```

---

## Fluxo Authorization Code com PKCE (`S256`)

O PKCE (`code_challenge_method=S256`) é **obrigatório por padrão** (`requirePkce: true`) tanto para SPAs públicos e apps mobile quanto para clientes confidenciais no servidor.

### 1. Redirecionar o usuário para `/oauth2/authorize`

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

O SmartAccess redireciona o usuário para a interface hospedada de login (`access.verifik.co/sign-in/<projectId>?oidc_req=<requestId>`). Depois que o usuário conclui a autenticação (e qualquer MFA TOTP ou step-up biométrico exigido), a interface conclui a autorização via:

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

> Se `mfaPolicy` for `"required"` ou o usuário já tiver TOTP cadastrado e ainda não tiver concluído o segundo fator (`mfaPending: true`), `/oauth2/authorize/complete` rejeita com **`403` (`mfa_required`)** até que a verificação TOTP eleve a sessão para `acr: "aal2"`.

Em caso de sucesso, o navegador redireciona de volta para `redirect_uri?code=<AUTH_CODE>&state=<STATE>`.

---

### 2. Trocar o Authorization Code por tokens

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

**Resposta:**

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

### 3. Refresh tokens e detecção de reutilização

Quando `offline_access` é concedido, troque um refresh token por um novo par de tokens:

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

Cada chamada de renovação **rotaciona** o refresh token e marca o anterior como consumido. Se um refresh token já rotacionado for reapresentado, o SmartAccess **revoga automaticamente toda a família de refresh tokens e a `AuthSession` associada** para conter o roubo de tokens.

---

## Endpoints de suporte OIDC padrão

| Endpoint | Método | Autenticação | Finalidade |
| --- | --- | --- | --- |
| `/oauth2/userinfo` | `GET`, `POST` | `Authorization: Bearer <access_token>` | Retorna claims OIDC padrão (`sub`, `email`, `email_verified`, `phone_number`, `phone_number_verified`, `name`) no escopo do token |
| `/oauth2/introspect` | `POST` | Credenciais de cliente | Introspecção de token RFC 7662 (`{ active, sub, scope, exp, sid, amr, acr }`) |
| `/oauth2/revoke` | `POST` | Credenciais de cliente | Revogação de token RFC 7009 (revoga a família de refresh tokens e a `AuthSession` vinculada) |
| `/oauth2/logout` | `GET`, `POST` | `id_token_hint` + `post_logout_redirect_uri` | RP-Initiated Logout — revoga a `AuthSession` e redireciona para uma entrada registrada em `postLogoutRedirectUris` |

Todas as rotas `/oauth2/*` também possuem aliases `/v3/oauth2/*`.

---

## Gestão de clientes OAuth e JWKS pelo operador

Gerencie as configurações OIDC por projeto visualmente na página **SmartAccess Project Detail** ou de forma programática usando um JWT de operador (`smartAccess:read` / `smartAccess:update`):

| Endpoint | Método | Descrição |
| --- | --- | --- |
| `/v3/oidc/clients/:projectFlowId` | `GET` | Consulta a configuração OIDC (`clientId`, `redirectUris`, `postLogoutRedirectUris`, `allowedScopes`, `requirePkce`, URLs de descoberta e JWKS) |
| `/v3/oidc/clients/:projectFlowId` | `PUT` | Habilita/desabilita OIDC, atualiza `redirectUris`, `postLogoutRedirectUris`, `allowedScopes`, `requirePkce`, `idTokenTtlSeconds`, `refreshTokenTtlSeconds` |
| `/v3/oidc/clients/:projectFlowId/rotate-secret` | `POST` | Gera ou rotaciona o `client_secret` confidencial (retornado apenas uma vez; armazenado em repouso como hash SHA-256) |
| `/v3/oidc/jwks/rotate` | `POST` | Gera uma nova chave ativa de assinatura ES256 mantendo as chaves anteriores publicadas em `/.well-known/jwks.json` durante a janela de sobreposição |
