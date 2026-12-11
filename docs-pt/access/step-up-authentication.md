---
id: step-up-authentication
title: API GA de Autenticação Step-Up
description: Proteja ações de alto risco do usuário (transferências, pagamentos, alterações de função) com desafios AAL2 fail-closed em 5 fatores (Passkey, TOTP, Face Liveness, HumanID, KYC oficial) e tokens de prova ES256 JWKS
slug: /access/step-up-authentication
---

# API GA de Autenticação Step-Up

A **API de Autenticação Step-Up** permite que qualquer backend — mesmo aplicações que não utilizam o SmartAccess para login primário — proteja ações sensíveis (transferências bancárias, aprovações de pagamento, troca de e-mail ou exclusão de conta) atrás de um **desafio criptográfico fail-closed** vinculado ao payload exato da ação.

---

## Como funciona o Step-Up vinculado à ação

1. Seu backend chama `POST /v3/auth/step-up` com `actionType` e `actionMetadata` (por exemplo `{ "amount": 2500, "currency": "USD", "beneficiary": "acct_99" }`).
2. A Verifik calcula um **`actionHash`** SHA-256 determinístico sobre o par canônico `{ actionType, actionMetadata }` e retorna um `challengeId` de curta duração (`60`–`900` segundos, padrão `300`) e uma `challengeUrl` hospedada (`https://access.verifik.co/step-up/:challengeId`).
3. O usuário final conclui a verificação na interface hospedada (ou pelo seu cliente próprio) usando um dos **5 fatores Step-Up suportados**: `passkey`, `totp`, `face_liveness`, `human_id` ou `kyc`.
4. A Verifik transita atomicamente o desafio de `pending` para `completed` (evitando emissão dupla por condição de corrida e replay de prova), emite um **JWT de prova Step-Up ES256 válido por 5 minutos** (`typ: "verifik.step_up+jwt"`, assinado com a chave rotativa publicada em `/.well-known/jwks.json`) e dispara um webhook assinado **`auth.step_up_completed`**.
5. Se uma `returnUrl` validada tiver sido configurada, a interface hospedada redireciona para `<returnUrl>?step_up_proof=<JWT>&challenge_id=<CHALLENGE_ID>`. Seu backend valida `proofToken` offline via JWKS ou via `POST /v3/auth/step-up/verify` — confirmando a assinatura criptográfica, `expectedSub` e se `action_hash` corresponde exatamente à transação que está sendo executada.

---

## Endpoints

| Endpoint | Método | Autenticação | Finalidade |
| --- | --- | --- | --- |
| `/v3/auth/step-up` | `POST` | JWT de operador (`smartAccess:update`) | Cria um desafio Step-Up vinculado à ação |
| `/v3/auth/step-up/self` | `POST` | JWT do usuário final | Cria um desafio Step-Up de autoatendimento (`action_type`: `account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`) |
| `/v3/auth/step-up/:id` | `GET` | JWT de operador (`smartAccess:read`) | Consulta o status do desafio (`pending`, `completed`, `expired`, `failed`), `verifiedMethod`, `amr` e `sandbox` |
| `/v3/auth/step-up/:id/inspect` | `GET` | JWT do usuário final | Obtém identidade visual do desafio, `allowedMethods`, elegibilidade por fator em `availableForUser` e `sandbox` |
| `/v3/auth/step-up/:id/passkey/options` | `POST` | JWT do usuário final | Gera opções de asserção WebAuthn restritas ao usuário (`rpId` e `allowCredentials` filtrado) para step-up via passkey |
| `/v3/auth/step-up/:id/complete` | `POST` | JWT do usuário final | Verifica um dos 5 fatores permitidos e emite o `proofToken` ES256 (`10` req / `60s` por desafio + IP) |
| `/v3/auth/step-up/verify` | `POST` | JWT de operador (`smartAccess:read`) | Verificação no servidor de `proofToken`, `expectedActionType`, `expectedActionMetadata` / `expectedActionHash`, `expectedSub` e `sandbox` |

---

## Métodos Step-Up suportados (`allowedMethods`)

Cada desafio especifica `allowedMethods` (padrão `["passkey", "totp"]`) dentre os 5 métodos suportados:

| Método | Fator | `amr` resultante | Regras de verificação |
| --- | --- | --- | --- |
| `totp` | App autenticador RFC 6238 ou código de recuperação | `["otp"]` ou `["rec"]` | Verifica um código TOTP de 6 dígitos (janela ±30s, antirreplay atômico por passo) ou código de recuperação de uso único de 8 caracteres |
| `passkey` | Passkey FIDO2 / WebAuthn | `["hwk", "uv"]` | Restringe `allowCredentials` estritamente ao `AuthUser` autenticado e valida a asserção vinculada a esse usuário |
| `face_liveness` | Prova de vida facial passiva + comparação 1:1 | `["bio", "face"]` | Executa prova de vida antifraude ao vivo e comparação facial 1:1 com a referência cadastrada do usuário (falha em modo fechado se não houver rosto cadastrado) |
| `human_id` | Prova Zero-Knowledge HumanAuthn | `["bio", "zkp"]` | Valida uma prova HumanID de conhecimento zero cadastrada + selfie ao vivo, string/QR de prova HumanID + selfie ao vivo ou um `biometricValidationId` recente (`<= 15 min`) com correspondência de tenant, projeto e sujeito além de antirreplay atômico |
| `kyc` | KYC governamental verificado | `["kyc", "idv"]` | Confirma uma `AppRegistration` de onboarding recente (`<= 15 min`) `COMPLETED` com `DocumentValidation` `ACTIVE` não substituída (ou aprovação manual explícita de KYC) no mesmo usuário e projeto, com antirreplay de uso único (`409:step_up_proof_replayed`, `410:kyc_proof_expired`) |

---

## Fluxo da API passo a passo

### 1. Criar desafio (backend operador)

```http
POST https://api.verifik.co/v3/auth/step-up
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "authUserId": "AUTH_USER_ID",
  "actionType": "wire_transfer",
  "actionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  "returnUrl": "https://your-app.example.com/smart-access-callback",
  "ttlSeconds": 300
}
```

- A vinculação do sujeito exige pelo menos um entre `authUserId`, `externalUserId` ou `email`. Desafios sem vínculo falham em modo fechado (`403:step_up_subject_mismatch`).
- `returnUrl`, quando informada, deve usar `https://` (ou `http://localhost` / `http://127.0.0.1` em desenvolvimento local) e sua origem deve coincidir com `integrations.redirectUrl` ou `oauth.redirectUris` do `ProjectFlow`.

**Resposta (`201 Created`):**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "authUserId": "AUTH_USER_ID",
    "externalUserId": null,
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:05:00.000Z",
    "challengeUrl": "https://access.verifik.co/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21"
  }
}
```

### 2. Inspecionar desafio e fatores elegíveis (usuário final)

```http
GET https://api.verifik.co/v3/auth/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21/inspect
Authorization: Bearer <END_USER_JWT>
```

**Resposta (`200 OK`):**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "projectName": "Acme Banking",
    "branding": {},
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "availableForUser": {
      "totp": true,
      "passkey": true,
      "face_liveness": true,
      "human_id": false,
      "kyc": true
    },
    "sandbox": false,
    "expiresAt": "2026-12-10T20:05:00.000Z"
  }
}
```

### 3. Concluir o desafio (5 fatores)

Redirecione o usuário para a `challengeUrl` hospedada (`https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>`) ou chame `POST /v3/auth/step-up/:challengeId/complete` diretamente via API ou [`@verifik/access`](/verifik-pt/access/sdks/core/).

Todos os 5 métodos de verificação (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`), payloads exatos de requisição/resposta, comportamento da UI hospedada e códigos de erro estão documentados em **[Métodos de verificação Step-Up](/verifik-pt/access/step-up-methods/)**.

---

## Verificar a prova antes de executar a ação

### Verificação pela API no servidor

```http
POST https://api.verifik.co/v3/auth/step-up/verify
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "proofToken": "<ES256_PROOF_JWT>",
  "expectedActionType": "wire_transfer",
  "expectedActionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "expectedSub": "AUTH_USER_ID"
}
```

*(Você também pode passar `expectedActionHash` diretamente no lugar de `expectedActionMetadata`.)*

**Resposta (`200 OK`):**

```json
{
  "data": {
    "valid": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "sub": "AUTH_USER_ID",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "verifiedMethod": "face_liveness",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "verifiedAt": "2026-12-10T20:01:00.000Z"
  }
}
```

> **Modo Sandbox / Demo (`sandbox: true | false`):** `complete`, `inspect`, `getChallenge` (`GET /v3/auth/step-up/:id`), `verify` e webhooks `auth.step_up_completed` informam `sandbox: true | false`. Quando `project.demoMode` está ativo em um projeto de demonstração em produção, provas Step-Up emitem `sandbox: true` e ignoram a correspondência facial ao vivo e a validade do KYC. Backends em produção devem rejeitar provas com `sandbox === true` (`allowSandbox: false` por padrão em `@verifik/access` e `@verifik/access-nextjs`).

Se qualquer campo de `actionMetadata` tiver sido alterado (por exemplo, mudar `amount` de `2500` para `25000`), a verificação falha em modo fechado com **`403` (`step_up_action_hash_mismatch`)**.

### Verificação offline via JWKS ES256 (Node.js)

Use [`verifyStepUpProofToken`](/verifik-pt/access/sdks/core/) em `@verifik/access` ou qualquer biblioteca JOSE padrão:

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifyStepUpProof(proofToken, projectId, expectedActionHash) {
  const { payload } = await jwtVerify(proofToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: projectId,
    algorithms: ["ES256"],
  });

  if (payload.typ !== "verifik.step_up+jwt" || payload.action_hash !== expectedActionHash) {
    throw new Error("Prova step-up inválida ou incompatível");
  }
  if (payload.sandbox === true) {
    throw new Error("Provas step-up de sandbox são rejeitadas em produção");
  }
  return payload;
}
```

---

## Guias relacionados e testes no Console

- **[Métodos de verificação Step-Up](/verifik-pt/access/step-up-methods/)** — Payloads detalhados para `passkey`, `totp`, `face_liveness`, `human_id` e `kyc`, UX hospedada `/step-up/:challengeId` e códigos de erro.
- **[Assistente de configuração no Console e Playground](/verifik-pt/access/console-setup-and-playground/)** — Teste criação de desafios, inspeção de prova em `/smart-access-callback` e `POST /v3/auth/step-up/verify` interativamente em Project Detail → **Security**.
- **[SDKs do SmartAccess (`@verifik/access*`)](/verifik-pt/access/sdks/)** — `launchStepUp` no cliente, `useStepUp()` / `<StepUpGuard>` no React, `requireStepUp()` no Next.js e `verifikStepUpGuard()` no Angular.
