---
id: passkeys-magic-links-mfa
title: Passkeys, Magic Links e MFA TOTP
description: Passkeys FIDO2/WebAuthn sem senha, Magic Links no mesmo navegador, MFA por aplicativo autenticador RFC 6238 e o Portal de Segurança hospedado /account/security para usuários finais
slug: /access/passkeys-magic-links-mfa
---

# Passkeys, Magic Links e MFA TOTP

O SmartAccess amplia a autenticação sem senha além de OTP por e-mail/telefone e Prova de Vida Facial com três métodos baseados em padrões, além de um portal hospedado de autoatendimento em segurança:

1. **Passkeys FIDO2 / WebAuthn** (`amr: ["hwk", "uv"]`, `acr: "aal2"`)
2. **Magic Links reais** (`amr: ["ema", "mlk"]`, tokens criptográficos de uso único com vinculação opcional ao mesmo navegador)
3. **MFA TOTP RFC 6238** (`amr: [..., "otp"]`, `acr: "aal2"`, além de 10 códigos de recuperação de uso único)
4. **Portal de Segurança hospedado para usuários finais** (`https://access.verifik.co/account/security`) para gestão própria de sessões, passkeys e MFA TOTP

---

## 1. Passkeys FIDO2 / WebAuthn

Habilite `loginSettings.allowPasskeys: true` no seu `ProjectFlow` SmartAccess para permitir que usuários finais cadastrem e façam login com autenticadores de plataforma (Face ID, Touch ID, Windows Hello, Passkeys no Android) ou chaves de segurança externas.

### Endpoints

Endpoints protegidos de cadastro e gestão de passkeys (`register/{options,verify}`, `GET`, `PATCH`, `DELETE`) são montados tanto em `/v3/passkeys/*` quanto em `/v3/auth/passkeys/*`. As rotas públicas de asserção (`authenticate/{options,verify}`) ficam em `/v3/passkeys/*`:

| Endpoint | Método | Autenticação | Finalidade |
| --- | --- | --- | --- |
| `/v3/passkeys/register/options` · `/v3/auth/passkeys/register/options` | `POST` | JWT do usuário final | Gera opções de registro WebAuthn (`PublicKeyCredentialCreationOptions`) e um `challengeId` de uso único; vincula `stepUpProof` / `x-step-up-proof` quando o Step-Up `account.passkey.register` é exigido |
| `/v3/passkeys/register/verify` · `/v3/auth/passkeys/register/verify` | `POST` | JWT do usuário final | Valida o atestado, verifica o `stepUpProof` / `x-step-up-proof` de uso único vinculado e armazena a chave pública da credencial, `aaguid` e contador de assinaturas no `AuthUser` |
| `/v3/passkeys/authenticate/options` | `POST` | Pública (ou JWT do usuário final para step-up) | Gera opções de asserção WebAuthn (`projectId`, dica opcional de `email`/`phone` ou `allowCredentials` restrito ao usuário para sessões ativas válidas; tokens bearer inválidos, revogados, de outro projeto, `mfaPending` ou `stepUpPending` são ignorados e fazem fallback seguro para login anônimo descobríbel) |
| `/v3/passkeys/authenticate/verify` | `POST` | Pública | Verifica a asserção WebAuthn, aplica proteção contra clonagem via contador de assinaturas e emite JWT de sessão `acr: "aal2"` |
| `/v3/passkeys` · `/v3/auth/passkeys` | `GET` | JWT do usuário final ou operador | Lista passkeys cadastradas com `{ rpId, userId, credentials }` (`userId` e `credentialId` em Base64URL sem preenchimento) |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `PATCH` | JWT do usuário final ou operador | Renomeia uma passkey (`{ "deviceName": "..." }` ou `{ "nickname": "..." }`, `1`–`120` caracteres) |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `DELETE` | JWT do usuário final ou operador | Revoga uma credencial passkey (`403:step_up_required` com `action_type: "account.passkey.delete"`, `409:last_factor_cannot_be_removed`, `401:session_invalid`) |

### Exemplo de fluxo de login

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

Passe o `data.options` retornado (usando sempre o `options.rpId` fornecido pelo servidor) para `navigator.credentials.get(...)` e envie a asserção para `/v3/passkeys/authenticate/verify`:

```json
{
  "challengeId": "RETURNED_CHALLENGE_ID",
  "projectId": "YOUR_PROJECT_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- **Fallback anônimo seguro em `authenticate/options`:** Se `POST /v3/passkeys/authenticate/options` receber um token `Authorization: Bearer` inválido, expirado, revogado, de outro projeto, `mfaPending` ou `stepUpPending`, o endpoint ignora o token e faz fallback seguro para opções anônimas de login descobríbel em vez de falhar ou vazar credenciais do usuário.
- **Barreiras Step-Up de passkey por autoatendimento:** Cadastrar ou excluir uma passkey pode retornar **`403` (`step_up_required`)** com `action_type` (`account.passkey.register` ou `account.passkey.delete`). Crie um desafio de autoatendimento via `POST /v3/auth/step-up/self`, conclua-o e envie a prova em `x-step-up-proof` ou `stepUpProof`. No cadastro, `register/options` e `register/verify` vinculam o mesmo `stepUpProof` de uso único entre ambas as chamadas (`409:step_up_proof_replayed` na reutilização). Excluir o último fator de autenticação restante retorna `409:last_factor_cannot_be_removed`, e sessões inválidas ou revogadas retornam `401:session_invalid`.

### Resposta da listagem e renomeação por autoatendimento

`GET /v3/auth/passkeys` retorna `{ data: { rpId, userId, credentials }, rpId, userId, credentials, total, limit, page, pages }` (enquanto `GET /v3/passkeys` preserva `data` como o array de credenciais junto dos campos de nível superior `rpId`, `userId` e `credentials`). Bytes brutos de `publicKey` nunca são expostos; registros sanitizados incluem:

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

- `userId` e cada `credentials[].credentialId` são strings **Base64URL sem preenchimento** validadas (`^[A-Za-z0-9_-]+$`), prontas para sincronização com gerenciadores de senhas via `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })`.
- Renomeie via `PATCH https://api.verifik.co/v3/auth/passkeys/:id` com `{ "deviceName": "Work MacBook Pro" }` (ou `{ "nickname": "Work MacBook Pro" }`).

---

## 2. Magic Links reais

Habilite `loginSettings.magicLink: true` no seu `ProjectFlow` SmartAccess. Configurações opcionais:

- `loginSettings.magicLinkTtlSeconds`: Expiração do token em segundos (`120`–`3600`, padrão `600`).
- `loginSettings.magicLinkSameBrowser`: Padrão `true`. Quando habilitado, `/send` define um cookie assinado `HttpOnly; SameSite=Lax` (`verifik_ml_bind`) para que links abertos em outro navegador exijam confirmação ou falhem na verificação cruzada.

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
  "language": "pt"
}
```

- Gera um token criptograficamente aleatório de 256 bits e armazena **apenas seu hash SHA-256** no MongoDB.
- Envia um e-mail personalizado com link para `https://access.verifik.co/magic-link/verify?token=<RAW_TOKEN>`.
- Aplica intervalo mínimo de reenvio por e-mail (`429:magic_link_cooldown`) e regras de whitelist do projeto.

### Inspecionar e verificar Magic Link

```http
POST https://api.verifik.co/v3/auth/magic-link/inspect
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

Retorna identidade visual do projeto, e-mail mascarado, expiração e `sameBrowserMatch` sem consumir o token (evitando que scanners de segurança de e-mail queimem o link ao fazer pré-busca da URL).

Quando o usuário clicar em **Continuar** (ou houver verificação automática no mesmo navegador):

```http
POST https://api.verifik.co/v3/auth/magic-link/verify
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

Consome o token atomicamente (uso único; reapresentação retorna `409:magic_link_already_used`), cria/atualiza `AuthUser` + `AuthSession` e retorna `{ token, appLogin, authUser, redirectUrl }`.

---

## 3. MFA TOTP RFC 6238 e códigos de recuperação

Configure a exigência de MFA por projeto em `ProjectFlow.loginSettings`:

| Campo | Valores | Descrição |
| --- | --- | --- |
| `loginSettings.mfaPolicy` | `"off"` (padrão), `"optional"`, `"required"` | Controla se logins AAL1 (OTP por e-mail, OTP por telefone, Magic Link) sugerem configuração opcional ou exigem verificação TOTP antes de liberar acesso OIDC / à aplicação |
| `loginSettings.mfaIssuer` | String (máx. 64 caracteres) | Rótulo de emissor exibido no Google Authenticator, 1Password, Authy ou Microsoft Authenticator (usa o nome do projeto por padrão) |

> **Exigência AAL2:** Quando `mfaPolicy` é `"required"` ou o usuário já possui TOTP cadastrado, tokens de login AAL1 incluem `mfaPending: true` (`mfaAction: "enroll" | "challenge"`). Tanto `/oauth2/authorize/complete` quanto `/v2/auth/project-login` rejeitam tokens `mfaPending` com **`403` (`mfa_required`)** até que a verificação TOTP eleve a `AuthSession` para `acr: "aal2"`.

### Endpoints de MFA para usuário final

Todas as rotas de MFA para usuário final exigem `Authorization: Bearer <END_USER_SESSION_JWT>`:

| Endpoint | Método | Corpo | Descrição |
| --- | --- | --- | --- |
| `/v3/auth/mfa/status` | `GET` | — | Retorna `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }` |
| `/v3/auth/mfa/totp/enroll` | `POST` | — | Gera um segredo Base32 RFC 4648 de 20 bytes (criptografado com AES-256-GCM em repouso) e URI `otpauth://totp/...` para renderização de QR Code |
| `/v3/auth/mfa/totp/confirm` | `POST` | `{ "code": "123456" }` | Verifica o primeiro código de 6 dígitos, ativa o TOTP, eleva a sessão para `aal2`, retorna um `token` atualizado e **10 códigos de recuperação de uso único** (`XXXX-XXXX`, armazenados em hash SHA-256) |
| `/v3/auth/mfa/totp/verify` | `POST` | `{ "code": "123456" }` ou `{ "code": "ABCD-EFGH" }` | Verifica um código TOTP de 6 dígitos (janela ±30s, antirreplay atômico por passo) ou código de recuperação de uso único; retorna `token` elevado para `aal2` |
| `/v3/auth/mfa/recovery-codes/regenerate` | `POST` | `{ "code": "123456" }` | Substitui os códigos de recuperação existentes por 10 novos após validar um código TOTP atual |
| `/v3/auth/mfa/totp/disable` | `POST` | `{ "code": "123456" }` | Desativa o TOTP para o usuário (rejeitado com `403:mfa_required_by_policy` quando `mfaPolicy === "required"`) |

### Proteção contra bloqueio e replay

- **Proteção contra replay:** Cada janela de tempo TOTP de 30 segundos verificada é registrada atomicamente (`lastUsedStep`); reutilizar o mesmo código dentro da mesma janela retorna **`403` (`totp_code_replayed`)**.
- **Bloqueio por força bruta:** 5 códigos inválidos consecutivos bloqueiam o fator por 5 minutos e retornam **`429` (`mfa_locked_out`)**.

### Redefinição de MFA pelo operador

Se um usuário perder o dispositivo autenticador e os códigos de recuperação, um operador autorizado do workspace (`smartAccess:update`) pode redefinir seu fator MFA:

```http
DELETE https://api.verifik.co/v3/auth/users/:userId/mfa
Authorization: Bearer <OPERATOR_JWT>
```

Remove os registros `MfaFactor` do usuário, define `mfaEnabled: false` e dispara um webhook assinado `auth.mfa.reset`.

---

## 4. Portal de Segurança hospedado (`/account/security`)

Envie usuários autenticados para `https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>` para que gerenciem sessões ativas, renomeiem ou revoguem Passkeys (com identificação de provedor por `aaguid` e sincronização com gerenciador de senhas) e configurem ou gerenciem o MFA TOTP sem código adicional.

Consulte **[Portal de Segurança hospedado e APIs de autoatendimento](/verifik-pt/access/security-portal/)** para parâmetros de query, higiene de token, isolamento dos limites de token do usuário final, barreiras Step-Up de autoatendimento (`POST /v3/auth/step-up/self`) e detalhes de gestão.
