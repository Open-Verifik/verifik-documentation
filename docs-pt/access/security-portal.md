---
id: security-portal
title: Portal de Segurança hospedado e APIs de autoatendimento
description: Portal de autoatendimento para usuários finais (/account/security) e APIs para AuthSessions, Passkeys (com metadados AAGUID e renomeação), MFA TOTP e isolamento de limites de token do usuário final
slug: /access/security-portal
---

# Portal de Segurança hospedado e APIs de autoatendimento

O SmartAccess inclui um **Portal de Segurança hospedado para usuários finais** em `https://access.verifik.co/account/security` para que usuários inspecionem sessões ativas, gerenciem Passkeys FIDO2 e configurem MFA por autenticador TOTP sem exigir telas personalizadas de configurações no seu frontend. Todos os recursos também são expostos pelas APIs de autoatendimento `/v3/*` e por [`@verifik/access`](/verifik-pt/access/sdks/core/).

---

## 1. Portal hospedado (`/account/security`)

Redirecione usuários finais autenticados diretamente para:

```text
https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>&tab=passkeys
```

- **Parâmetros de query e higiene de token:** Aceita `?token=<END_USER_SESSION_JWT>` (removido imediatamente da barra de endereços do navegador via `history.replaceState`, ou recorre a `localStorage.getItem("accessToken")`) e `?tab=sessions|passkeys|mfa` opcional.
- **Interface acessível e adaptável ao tema:** Abas acessíveis por teclado (`sessions`, `passkeys`, `mfa`), tabela responsiva de sessões (cartões empilhados via `@container` em telas estreitas), modais de confirmação com `<dialog>` nativo e suporte completo aos temas claro e escuro.

---

## 2. Aba de sessões ativas e APIs de autoatendimento de sessão

Tokens de sessão do usuário final só podem inspecionar e revogar suas próprias `AuthSession`s dentro do mesmo par `{ authUser, project }`:

| Endpoint | Método | Autenticação | Comportamento |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | JWT do usuário final ou operador | Lista sessões (`status=active\|revoked\|expired\|all`, `page`, `perPage`). Tokens de usuário final ficam estritamente restritos ao seu próprio `{ authUser, project }` e retornam `isCurrent: true` na sessão ativa |
| `/v3/auth/sessions/:id/revoke` | `POST` | JWT do usuário final ou operador | Revoga uma sessão (`{ "reason": "user_revoked" }`). Chamadas de usuário final falham em modo fechado (`404`) para sessões pertencentes a outro usuário ou projeto |
| `/v3/auth/sessions/revoke-all` | `POST` | JWT do usuário final ou operador | Revoga em massa sessões ativas do solicitante; aceita `{ "excludeCurrent": true, "excludeSessionId": "..." }` (por padrão mantém a sessão atual ativa). Pode exigir `stepUpProof` (cabeçalho `x-step-up-proof` ou body) para `account.sessions.revoke_all` |

- Qualquer parâmetro `client`, `project` ou `authUser` enviado via query ou body com token de usuário final é ignorado.
- Toda chamada valida o `jti` / `sid` ativo do solicitante no MongoDB (`401:session_invalid` se revogado ou expirado; `403:auth_user_blocked` se bloqueado).
- Para diretório de usuários no nível do operador, políticas de sessão e exclusão LGPD/GDPR, consulte [Usuários de autenticação, sessões e webhooks assinados](/verifik-pt/access/users-sessions-webhooks/).

---

## 3. Aba de Passkeys e APIs de autoatendimento de Passkey

Endpoints protegidos de cadastro e gestão de passkeys (`register/{options,verify}`, `GET`, `PATCH`, `DELETE`) ficam disponíveis tanto em `/v3/passkeys/*` quanto em `/v3/auth/passkeys/*`:

- **Detecção de capacidades:** O portal verifica `PublicKeyCredential.getClientCapabilities()` antes de exibir o fluxo **Adicionar Passkey**.
- **Identificação de provedor (`aaguid`):** Mapeia valores FIDO `aaguid` para nomes e ícones reconhecíveis (Chaves do iCloud, Gerenciador de Senhas do Google, Windows Hello, 1Password, Bitwarden, YubiKey etc.), com fallback adequado para AAGUID zerado (`00000000-0000-0000-0000-000000000000`).
- **Renomeação e revogação inline:** Renomeie credenciais (`1`–`120` caracteres) via `PATCH /v3/auth/passkeys/:id` com `{ "deviceName": "Work MacBook Pro" }` (ou `{ "nickname": "..." }`) e revogue via `DELETE /v3/auth/passkeys/:id` (protegido contra remoção do último fator de autenticação restante com `409:last_factor_cannot_be_removed`).
- **Sincronização com gerenciadores de senhas:** Chama `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })` no carregamento e após exclusões usando o `rpId` retornado pelo servidor e IDs validados em **Base64URL sem preenchimento** (`^[A-Za-z0-9_-]+$`).

### Resposta da listagem por autoatendimento (`GET /v3/auth/passkeys`)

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
        "aaguid": "fbfc3007-154e-4ecc-8c0b-6e020557d7bd",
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

---

## 4. Aba Autenticador (MFA TOTP)

Dentro da aba **Autenticador** (baseada em `/v3/auth/mfa/*`):

- **Cadastrar e confirmar:** Exibe um QR Code + segredo manual Base32 copiável (`POST /v3/auth/mfa/totp/enroll`) e ativa o TOTP após verificar o primeiro código de 6 dígitos (`POST /v3/auth/mfa/totp/confirm`), revelando **10 códigos de recuperação de uso único**.
- **Regenerar e desativar:** Exibe quantos códigos de recuperação restam (`GET /v3/auth/mfa/status`), permite regenerar 10 códigos novos com cópia/download em `.txt` (`POST /v3/auth/mfa/recovery-codes/regenerate`) e permite desativar o TOTP mediante confirmação em `<dialog>` nativo (`POST /v3/auth/mfa/totp/disable`, bloqueado com `403:mfa_required_by_policy` quando `mfaPolicy === "required"`).

---

## 5. Barreiras Step-Up de autoatendimento (`POST /v3/auth/step-up/self`)

Mutações sensíveis da conta no Portal de Segurança e nas APIs de autoatendimento são protegidas por barreiras Step-Up fail-closed:

- **Criar um desafio de autoatendimento:** Chame `POST /v3/auth/step-up/self` com `Authorization: Bearer <END_USER_SESSION_JWT>` e `{ "actionType": "<ACTION_TYPE>" }` (`action_type` também é aceito) para:
  - `account.sessions.revoke_all` — revogar todas as sessões ativas (`POST /v3/auth/sessions/revoke-all`)
  - `account.passkey.register` — cadastrar uma nova passkey (`POST /v3/passkeys/register/options` + `POST /v3/passkeys/register/verify` e `/v3/auth/passkeys/register/*`)
  - `account.passkey.delete` — excluir uma passkey existente (`DELETE /v3/passkeys/:id` e `DELETE /v3/auth/passkeys/:id`)
- **Step-Up obrigatório (`403 step_up_required`):** Quando a verificação Step-Up for necessária e nenhuma prova válida for enviada, o endpoint retorna `403` com `code: "step_up_required"` e `action_type` indicando qual ação de autoatendimento precisa ser verificada.
- **Envio da prova (`stepUpProof` / `x-step-up-proof`):** Após concluir o desafio, envie o `proofToken` no cabeçalho `x-step-up-proof` ou no campo JSON `stepUpProof` do corpo.
- **Vínculo de prova única no cadastro:** `register/options` e `register/verify` vinculam o mesmo `stepUpProof` de uso único entre as duas etapas da cerimônia de registro WebAuthn. Reutilizar uma prova consumida em outro cadastro ou mutação falha em modo fechado com **`409` (`step_up_proof_replayed`)**.
- **Proteção do último fator e de sessão:** Remover o último fator de autenticação restante falha com **`409` (`last_factor_cannot_be_removed`)**; sessões expiradas, revogadas ou ausentes falham com **`401` (`session_invalid`)**.

---

## 6. Escopo de limite de token do usuário final

Quando um JWT de fluxo de usuário final é apresentado em rotas protegidas no lugar de um JWT de operador, a Verifik aplica uma allowlist explícita com negação por padrão para rotas do usuário final:

- **Principais de sessão de login (`sub` obrigatório):** Somente tokens autenticados de login SmartAccess (`accessType: login_*` ou `biometric_step_up` contendo `sub`) podem acessar os endpoints de autoatendimento de Step-Up, Passkeys, Sessões e MFA. Tokens de onboarding/captura (AppRegistration, LivenessSession, Lead, Guest, KYB, SmartLink) são rejeitados com `403`.
- **Barreira de MFA pendente (`mfaPending: true`):** Enquanto o cadastro ou verificação de TOTP estiver pendente, apenas `GET /v3/auth/mfa/status` e `POST /v3/auth/mfa/totp/{enroll,confirm,verify}` são permitidos. Rotas de gestão de MFA (`disable`, `recovery-codes/regenerate`), Step-Up, Passkeys, Sessões, `GET /v2/app-logins/:id` e `POST /oauth2/authorize/complete` falham em modo fechado até a conclusão do MFA.
- **Barreira de Step-Up biométrico pendente (`stepUpPending: true`):** Tokens aguardando step-up biométrico obrigatório pós-OTP ficam bloqueados em Passkeys, Sessões e `GET /v2/app-logins/:id` até que a verificação biométrica seja concluída.
- **Rotas de autoatendimento permitidas:**
  - Autenticação reforçada (step-up): `POST /v3/auth/step-up/self`, `GET /v3/auth/step-up/:id/inspect`, `POST /v3/auth/step-up/:id/passkey/options`, `POST /v3/auth/step-up/:id/complete`
  - Passkeys: `POST /v3/passkeys/register/{options,verify}`, `GET /v3/passkeys`, `PATCH /v3/passkeys/:id`, `DELETE /v3/passkeys/:id` (além dos aliases `/v3/auth/passkeys*`)
  - Sessões: `GET /v3/auth/sessions`, `POST /v3/auth/sessions/:id/revoke`, `POST /v3/auth/sessions/revoke-all`
  - MFA: `GET /v3/auth/mfa/status`, `POST /v3/auth/mfa/totp/{enroll,confirm,verify,disable}`, `POST /v3/auth/mfa/recovery-codes/regenerate`, `DELETE /v3/auth/mfa/totp`
  - Conclusão OIDC: `POST /oauth2/authorize/complete` (e `/v3/oauth2/authorize/complete`)

---

## Guias relacionados

- [Passkeys, Magic Links e MFA TOTP](/verifik-pt/access/passkeys-magic-links-mfa/)
- [Usuários de autenticação, sessões e webhooks assinados](/verifik-pt/access/users-sessions-webhooks/)
- [SDKs do SmartAccess (`@verifik/access*`)](/verifik-pt/access/sdks/)
