---
id: users-sessions-webhooks
title: Usuários de autenticação, sessões e webhooks assinados
description: Gerencie identidades unificadas de usuários finais do SmartAccess, AuthSessions no servidor e por autoatendimento, escopo de limites de token do usuário final, exclusão LGPD/GDPR e webhooks auth.* assinados com HMAC-SHA256
slug: /access/users-sessions-webhooks
---

# Usuários de autenticação, sessões e webhooks assinados

O SmartAccess mantém um diretório unificado por projeto de **`AuthUser`**, rastreamento do ciclo de vida de **`AuthSession`** no servidor (com gestão pelo operador e autoatendimento pelo usuário final), **isolamento rigoroso dos limites de token do usuário final** e **webhooks `auth.*` assinados com HMAC-SHA256** para sincronização em tempo real com seu backend.

---

## 1. Diretório unificado de usuários (`/v3/auth/users`)

Toda autenticação bem-sucedida no SmartAccess (OTP por e-mail, OTP por telefone, Magic Link, Passkey, Face Liveness ou HumanID) cria ou atualiza automaticamente um registro `AuthUser` associado ao projeto e vincula suas `identities` verificadas.

Todos os endpoints abaixo exigem um JWT de operador (`Authorization: Bearer <OPERATOR_JWT>`) com permissões `smartAccess`.

| Endpoint | Método | Descrição |
| --- | --- | --- |
| `/v3/auth/users` | `GET` | Diretório paginado (`project`, `search`, `status=active\|blocked\|all`, `page`, `perPage`, `sort`) |
| `/v3/auth/users/:id` | `GET` | Perfil detalhado do usuário incluindo `identities`, `mfaEnabled`, `activeSessionCount` e `recentSessions` |
| `/v3/auth/users/:id/block` | `POST` | Bloqueia um usuário (`{ "reason": "fraud_check" }`), revogando imediatamente todas as `AuthSession`s ativas e magic links pendentes |
| `/v3/auth/users/:id/unblock` | `POST` | Restaura um usuário bloqueado para `active` |
| `/v3/auth/users/:id` | `DELETE` | **Exclusão GDPR/LGPD** — apaga permanentemente o `AuthUser`, todas as `AuthSession`s, `PasskeyCredential`s, `MfaFactor`s e `MagicLinkToken`s pendentes |

---

## 2. Motor de sessões no servidor (`/v3/auth/sessions`)

Configure políticas de sessão por projeto em `ProjectFlow.sessionSettings`:

| Configuração | Padrão | Intervalo | Descrição |
| --- | --- | --- | --- |
| `accessTokenTtlSeconds` | `900` (15 min) | `60`–`86400` | Tempo de vida dos JWTs de acesso emitidos |
| `sessionTtlSeconds` | `86400` (24 h) | `300`–`2592000` | Tempo de vida absoluto da sessão no servidor |
| `idleTimeoutSeconds` | `0` (desativado) | `0`–`86400` | Tempo limite deslizante por inatividade |
| `maxActiveSessions` | `10` | `1`–`100` | Máximo de sessões ativas simultâneas por usuário (as mais antigas são encerradas automaticamente) |
| `singleSessionOnly` | `false` | boolean | Revoga todas as sessões existentes sempre que o usuário entra em um novo dispositivo |

### Endpoints de gestão de sessões (operador e autoatendimento do usuário final)

| Endpoint | Método | Autenticação | Descrição |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | JWT do operador ou usuário final | Lista sessões (`status=active\|revoked\|expired\|all`, `page`, `perPage`). Tokens de operador podem filtrar por `project` / `authUser`; tokens de usuário final ficam estritamente fixados ao próprio `{ authUser, project }` e retornam `isCurrent: true` na sessão ativa |
| `/v3/auth/sessions/:id/revoke` | `POST` | JWT do operador ou usuário final | Revoga imediatamente uma sessão (`{ "reason": "user_revoked" }`). Chamadas de usuário final falham em modo fechado (`404:not_found`) para sessões de qualquer outro usuário ou projeto |
| `/v3/auth/sessions/revoke-all` | `POST` | JWT do operador ou usuário final | Revoga sessões ativas em massa. Operadores informam `{ "authUser": "..." }` ou `{ "project": "..." }`; usuários finais revogam apenas suas próprias sessões ativas e podem manter a sessão atual ativa com `{ "excludeCurrent": true }` (padrão `true`, `excludeSessionId` opcional). Chamadas de autoatendimento podem exigir `stepUpProof` / `x-step-up-proof` (`403:step_up_required` com `action_type: "account.sessions.revoke_all"`, `409:step_up_proof_replayed`, `401:session_invalid`) |

### Portal de autoatendimento e limites de token do usuário final

Usuários finais podem inspecionar sessões ativas, gerenciar passkeys e configurar MFA TOTP no portal hospedado `/account/security` ou pelas APIs de autoatendimento `/v3/auth/sessions*` e `/v3/auth/passkeys*` (isoladas por uma allowlist explícita com negação por padrão). Quando uma mutação retorna `403:step_up_required` (`action_type`: `account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`), os clientes iniciam a verificação via `POST /v3/auth/step-up/self` e tentam novamente com `x-step-up-proof` ou `stepUpProof` (com vínculo de prova única entre `register/options` + `register/verify` e proteção `409:last_factor_cannot_be_removed`). Consulte **[Portal de Segurança hospedado e APIs de autoatendimento](/verifik-pt/access/security-portal/)** para detalhes dos endpoints de autoatendimento, fixação de tenant/sujeito e allowlist completa de limites de token.

---

## 3. Webhooks `auth.*` assinados com HMAC-SHA256

Quando o seu `ProjectFlow` SmartAccess vincula um Webhook e possui um segredo de assinatura configurado, a Verifik envia eventos JSON padronizados e assinados via HTTPS (protegidos contra SSRF) a cada ação do ciclo de vida de autenticação.

### Endpoints de assinatura de webhook (operador)

| Endpoint | Método | Descrição |
| --- | --- | --- |
| `/v3/auth/webhooks/:projectFlowId/signing` | `GET` | Visualiza a URL do webhook, prévia do segredo de assinatura (`whsec_••••xxxx`) e tipos de eventos `auth.*` disponíveis |
| `/v3/auth/webhooks/:projectFlowId/signing/rotate` | `POST` | Gera ou rotaciona o segredo de assinatura `whsec_...` (texto puro exibido uma única vez; armazenado em repouso criptografado com AES-256-GCM) |
| `/v3/auth/webhooks/:projectFlowId/test` | `POST` | Envia uma entrega assinada `auth.webhook.test` para a URL vinculada do webhook e retorna o status da entrega |

### Catálogo de eventos

| Tipo de evento | Gatilho |
| --- | --- |
| `auth.login.succeeded` | Sessão do usuário final e JWT emitidos após a autenticação |
| `auth.session.revoked` | Sessão individual ou sessões em massa do usuário revogadas |
| `auth.user.blocked` | Operador bloqueou um `AuthUser` |
| `auth.user.unblocked` | Operador desbloqueou um `AuthUser` |
| `auth.user.erased` | Operador executou exclusão GDPR/LGPD de um `AuthUser` |
| `auth.passkey.registered` | Usuário final cadastrou uma nova Passkey FIDO2 |
| `auth.passkey.revoked` | Credencial passkey revogada pelo usuário ou operador |
| `auth.mfa.enrolled` | Usuário final confirmou o cadastro do autenticador TOTP |
| `auth.mfa.reset` | Operador redefiniu os fatores MFA de um usuário |
| `auth.account_locked` | Escudo de risco ou bloqueio de OTP suspendeu temporariamente uma conta |
| `auth.new_device` | Login detectado a partir de uma impressão digital de dispositivo ainda não vista |
| `auth.step_up_completed` | Usuário final concluiu um desafio Step-Up vinculado à ação (inclui `sandbox: true \| false`) |
| `auth.webhook.test` | Operador disparou um envio de teste do webhook |

### Cabeçalhos da requisição e envelope do payload

Toda entrega inclui:

```http
POST https://your-backend.example.com/webhooks/verifik
Content-Type: application/json
X-Verifik-Event: auth.login.succeeded
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1796070000
X-Verifik-Signature: t=1796070000,v1=9e8f...64_hex_chars...
```

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.login.succeeded",
  "created": 1796070000,
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "data": {
    "authUserId": "USER_ID",
    "sessionId": "SESSION_ID",
    "email": "alex@example.com",
    "method": "magicLink",
    "amr": ["ema", "mlk"],
    "acr": "aal1",
    "mfaPending": false
  }
}
```

### Verificação de assinatura (Node.js)

Sempre valide `X-Verifik-Signature` sobre os **bytes brutos exatos do corpo da requisição** (antes do parsing de JSON) e rejeite timestamps com mais de 5 minutos (`300` segundos) para evitar ataques de replay:

```js
import crypto from "crypto";

export function verifyVerifikWebhook(rawBody, signatureHeader, signingSecret, toleranceSeconds = 300) {
  if (!signatureHeader || !signingSecret) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(",").map((segment) => {
      const idx = segment.indexOf("=");
      return [segment.slice(0, idx).trim(), segment.slice(idx + 1).trim()];
    })
  );

  const timestamp = Number(parts.t);
  if (!Number.isFinite(timestamp) || Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSeconds) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", signingSecret)
    .update(`${timestamp}.${rawBody}`, "utf8")
    .digest("hex");

  const actualBuf = Buffer.from(parts.v1 || "", "hex");
  const expectedBuf = Buffer.from(expected, "hex");
  return actualBuf.length === expectedBuf.length && crypto.timingSafeEqual(actualBuf, expectedBuf);
}
```

### Verificação de assinatura (Python)

```python
import hashlib
import hmac
import time


def verify_verifik_webhook(
    raw_body: bytes,
    signature_header: str,
    signing_secret: str,
    tolerance_seconds: int = 300,
) -> bool:
    if not signature_header or not signing_secret:
        return False

    parts = {}
    for segment in signature_header.split(","):
        if "=" in segment:
            k, v = segment.split("=", 1)
            parts[k.strip()] = v.strip()

    try:
        timestamp = int(parts.get("t", "0"))
    except ValueError:
        return False

    if abs(int(time.time()) - timestamp) > tolerance_seconds:
        return False

    signed_payload = f"{timestamp}.".encode("utf-8") + raw_body
    expected = hmac.new(
        signing_secret.encode("utf-8"),
        signed_payload,
        hashlib.sha256,
    ).hexdigest()

    return hmac.compare_digest(parts.get("v1", ""), expected)
```
