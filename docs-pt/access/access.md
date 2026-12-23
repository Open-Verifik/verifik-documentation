---
id: access
title: Access API
description: Autenticação programática sem senha com OTP por e-mail, OTP por telefone (SMS/WhatsApp), Passkeys, Magic Links, HumanID Zero-Knowledge, ferramentas de DX no Console e SDKs npm oficiais
slug: /access
---

# Access API

A **Access API** expõe a autenticação do SmartAccess de forma programática para que você construa experiências de login personalizadas, valide sessões emitidas por fluxos hospedados do SmartAccess ou integre usando nossos SDKs oficiais em TypeScript e frameworks sem dependências externas.

## URL base e autenticação

```text
https://api.verifik.co
```

Endpoints públicos de início de login e validação de OTP/biometria operam sobre um **Project** e um **ProjectFlow** (`type: "login"`) configurados no [Verifik SmartAccess](https://ai.verifik.co/smart-access/projects). Endpoints protegidos (como verificação de sessão, APIs do portal de autoatendimento e step-up iniciado pelo servidor) exigem:

```text
Authorization: Bearer <your_token>
```

## Configuração rápida e DX no Console

Configure seu projeto visualmente em [ai.verifik.co/smart-access/projects](https://ai.verifik.co/smart-access/projects) em menos de 30 segundos (sem DPO obrigatório na Etapa 0, alternância unificada de login **HumanID**, Test Callback em um clique para `/smart-access-callback`, **Playground Interativo de Step-Up** e **Inspetor de Registros de Login**):

- **[Assistente de configuração no Console e Playground](/verifik-pt/access/console-setup-and-playground/)** — Passo a passo do assistente de 30 segundos, Test Callback, Playground de Step-Up e inspetor de registros `AppLogin`.
- **Criar um projeto (API)** — [Criar projeto](/verifik-pt/resources/projects/projects-create/)
- **Configurar um fluxo de login (`type: "login"`)** — [Atualizar fluxo de projeto](/verifik-pt/resources/project-flows/project-flows-update/)
- **Configurar webhooks** — [Integração de webhooks](/verifik-pt/resources/webhook-integration/)
- **Explorar App Logins** — [Visão geral de App Logins](/verifik-pt/resources/app-logins/)

### Guias e SDKs do SmartAccess v3

- **[SDKs do SmartAccess (`/access/sdks`)](/verifik-pt/access/sdks/)** — Guias modulares para [`@verifik/access`](/verifik-pt/access/sdks/core/), [`@verifik/access-react`](/verifik-pt/access/sdks/react/), [`@verifik/access-nextjs`](/verifik-pt/access/sdks/nextjs/) e [`@verifik/access-angular`](/verifik-pt/access/sdks/angular/).
- **[OAuth 2.0 / OIDC e JWKS ES256](/verifik-pt/access/oidc-and-jwks/)** — Authorization Code + PKCE (`S256`), JWKS ES256 rotativo, rotação de refresh token com detecção de reutilização, UserInfo, Revoke, Introspect e RP-Initiated Logout.
- **[Passkeys, Magic Links e MFA TOTP](/verifik-pt/access/passkeys-magic-links-mfa/)** — Passkeys FIDO2/WebAuthn, Magic Links de uso único no mesmo navegador e MFA por aplicativo autenticador RFC 6238.
- **[Portal de Segurança hospedado e APIs de autoatendimento](/verifik-pt/access/security-portal/)** — Portal hospedado `/account/security` para usuários finais, gestão própria de Passkeys e AuthSessions, MFA TOTP e isolamento de limites de token do usuário final.
- **[Usuários de autenticação, sessões e webhooks assinados](/verifik-pt/access/users-sessions-webhooks/)** — Diretório unificado `AuthUser`, exclusão LGPD/GDPR, políticas de `AuthSession` no servidor e webhooks `auth.*` assinados com HMAC-SHA256 (`X-Verifik-Signature`).
- **[Proteção contra bots, fraude e Attack Mode](/verifik-pt/access/bot-protection-and-attack-mode/)** — Escudo de risco com 6 políticas, lista de bloqueio persistente de dispositivos e Attack Mode em um clique (`1h / 6h / 24h`).
- **[API GA de Autenticação Step-Up](/verifik-pt/access/step-up-authentication/)** e **[Métodos de verificação Step-Up](/verifik-pt/access/step-up-methods/)** — Desafios fail-closed vinculados à ação em 5 fatores (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`) com tokens de prova JWT ES256 JWKS.
- **[Medição de MAU e modo Sandbox](/verifik-pt/access/usage-mau-and-sandbox/)** — Contagem mensal deduplicada de MAU (`GET /v3/auth/usage`) e funcionamento do modo sandbox em `api.verifik.co`.

---

## Envelope de resposta e semântica de erros

As respostas da API Verifik retornam um envelope padrão contendo `data`, `signature` e `id`:

```json
{
  "id": "VERIFIK_REQUEST_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "November 29, 2026 8:00 PM",
    "message": "Certified by Verifik.com"
  }
}
```

### Limites de taxa e proteção contra força bruta

Endpoints públicos de autenticação aplicam limites de taxa em janela deslizante e bloqueio por tentativas de OTP:

- **HTTP `402` (`insufficient_credits`)**: Os créditos do dono do projeto não cobrem um código por e-mail, SMS ou WhatsApp. Nada é enviado.
- **HTTP `403` (`otp_does_not_match`)**: Código OTP inválido enviado (tentativas 1–4).
- **HTTP `429` (`Too many requests. Try again later.`)**: Registro de validação bloqueado (`status: "failed"`) e identificador bloqueado por 1 hora após 5 tentativas incorretas consecutivas.
- **HTTP `429` (`otp_resend_cooldown`)**: Reenvio de OTP por e-mail solicitado antes do intervalo de espera de 60 segundos.
- **HTTP `429` (`RATE_LIMIT_EXCEEDED`)**: Limite de taxa de requisições excedido; consulte o cabeçalho de resposta `Retry-After`.

---

## 1. Autenticação por OTP de e-mail

Tutorial completo passo a passo: [Exemplo de acesso por e-mail](/verifik-pt/resources/email-access-example/).

### Enviar OTP por e-mail

```http
POST https://api.verifik.co/v2/email-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "type": "login",
  "validationMethod": "verificationCode",
  "language": "pt"
}
```

### Validar OTP por e-mail

```http
POST https://api.verifik.co/v2/email-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "otp": "123456"
}
```

Em caso de sucesso, `data` retorna `{ emailValidation, appLogin, token, showFaceLivenessRecommendation }`. Se `requireBiometricStepUp` estiver habilitado no fluxo, `data.stepUpRequired` será `true` e `data.token` ficará restrito exclusivamente à conclusão do step-up biométrico via `POST /v2/biometric-validations/app-login`.

---

## 2. Autenticação por OTP de telefone (SMS e WhatsApp)

### Enviar OTP por telefone

```http
POST https://api.verifik.co/v2/phone-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+55",
  "phone": "11999990100",
  "type": "login",
  "validationMethod": "verificationCode",
  "phoneGateway": "whatsapp",
  "language": "pt"
}
```

`phoneGateway` aceita `"sms"`, `"whatsapp"` ou `"both"` (dependendo da configuração do fluxo do projeto).

### Validar OTP por telefone

```http
POST https://api.verifik.co/v2/phone-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+55",
  "phone": "11999990100",
  "otp": "123456"
}
```

---

## 3. Autenticação biométrica com prova de vida facial

:::caution Descontinuado
O login com rosto sem HumanID foi descontinuado e substituído pelo [login com HumanID](#human-id-login). A configuração do SmartAccess não o oferece mais, então não crie novas integrações com ele. A API só continua aceitando esse login em projetos que o têm ativado. Nos demais, criar a sessão de prova de vida responde `404` (`Project_not_found_or_featured_disabled`). O fator `face_liveness` da [autenticação Step-Up](/verifik-pt/access/step-up-authentication) não é afetado.
:::

O login com Face Liveness executa detecção passiva de prova de vida e reconhecimento facial 1:N nas coleções vinculadas ao projeto.

### Etapa 1: Criar sessão de prova de vida

- **Login biométrico avulso (público):** `POST https://api.verifik.co/v2/biometric-validations`
- **Step-up biométrico após OTP (exige JWT de step-up/login):** `POST https://api.verifik.co/v2/biometric-validations/app-login` — [Criar validação biométrica de App Login](/verifik-pt/resources/create-an-app-login-biometric-validation/)

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "type": "login"
}
```

Retorna um `token` de sessão de prova de vida de curta duração usado na Etapa 2.

### Etapa 2: Validar selfie ao vivo

`POST https://api.verifik.co/v2/biometric-validations/validate` (com `Authorization: Bearer <liveness_session_token>`) — [Validar validação biométrica de App Login](/verifik-pt/resources/validate-an-app-login-biometric-validation/).

```json
{
  "image": "<BASE64_SELFIE_IMAGE>",
  "os": "WEB"
}
```

---

## 4. Login HumanID Zero-Knowledge (biometria criptográfica 1:1) {#human-id-login}

Quando o seu projeto do SmartAccess tem uma fonte de HumanID vinculada e ativa, os usuários podem entrar com descriptografia de prova biométrica 1:1 sem armazenamento central de templates biométricos. A fonte é um projeto do **SmartEnroll** para pessoas com o HumanID ativado, que conta quando **Login com HumanID** está ativado no seu projeto do SmartAccess, ou um projeto **HumanAuthn**. Um projeto em modo demo não pode ser a fonte. Veja [como escolher](/verifik-pt/access/console-setup-and-playground#human-id-source). Um projeto sem essa fonte, ou com o login com HumanID desativado, responde `403` (`human_id_login_not_configured`) nos endpoints de login com HumanID.

### Inicialização opcional de sessão pré-autenticação

```http
POST https://api.verifik.co/v2/app-logins/human-id/session
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "identifier": "alex@example.com"
}
```

Retorna um `sessionCode` de uso único válido por 5 minutos para repasse à aplicação hospedeira.

### Autenticar com prova HumanID + selfie ao vivo

```http
POST https://api.verifik.co/v2/app-logins/human-id
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "faceBase64": "<BASE64_SELFIE_IMAGE>",
  "identifier": "alex@example.com"
}
```

Para fluxos sem armazenamento (`storage: "none"`) com `allowDirectHumanIdInput: true`, informe `humanId` ou `qrImageBase64` (ou `sessionCode` obtido de `/human-id/session`) em vez de `identifier`.

### Erros do login com HumanID

- **HTTP `401` (`biometric_validation_failed`)**: Não foi possível abrir o HumanID com esta selfie, ou nenhum cadastro correspondente foi encontrado. Não é cobrado.
- **HTTP `402` (`insufficient_credits`)**: Os créditos do dono do projeto não cobrem o login.
- **HTTP `403` (`human_id_login_not_configured`)**: O projeto não tem uma fonte de HumanID vinculada e ativa, ou o login com HumanID está desativado.
- **HTTP `403` (`registration_not_completed`)**: O cadastro correspondente não está concluído.
- **HTTP `403` (`human_id_contact_not_verified`)**: O cadastro correspondente não tem um e-mail ou um telefone que a pessoa tenha confirmado com um código enviado a ela. Não contam um código confirmado em modo demo, um dado que só foi coletado nem um dado que sua equipe alterou depois.
- **HTTP `429` (`human_id_check_limit_reached`)**: No modo por verificação, a pessoa atingiu 10 verificações cobradas em uma hora.

---

## 5. Verificar uma sessão AppLogin ativa

Sempre valide o `token` retornado no seu backend antes de liberar o acesso ao usuário:

```bash
curl -X GET "https://api.verifik.co/v2/app-logins/session" \
  -H "Authorization: Bearer <APP_LOGIN_TOKEN>"
```

Retorna o registro completo de `AppLogin`, origem (`sourceType`, `sourceProject`, `appRegistration`) e detalhes da validação vinculada. Tokens com `stepUpPending: true` (`status: "pending_biometric"`) são rejeitados com `403:biometric_step_up_required` até que o step-up biométrico seja concluído.
