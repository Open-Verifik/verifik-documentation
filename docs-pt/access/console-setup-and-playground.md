---
id: console-setup-and-playground
title: Assistente de configuração no Console e Playground
description: Inicie um projeto SmartAccess em menos de 30 segundos com campos de DPO opcionais, alternância unificada do HumanAuthn, Test Callback em um clique, Playground Interativo de Step-Up e Inspetor de Registros de Login expandido
slug: /access/console-setup-and-playground
---

# Assistente de configuração no Console e Playground

O [Console Verifik SmartAccess](https://ai.verifik.co/smart-access/projects) agiliza a configuração inicial, os testes interativos de Step-Up e a inspeção de auditoria de autenticação para que desenvolvedores saiam do zero para testes ao vivo em menos de 30 segundos.

---

## 1. Assistente de configuração em 30 segundos

### Etapa 0 — Configuração básica rápida (DPO opcional)

Criar um novo projeto SmartAccess exige apenas **Nome do projeto** e países permitidos:

- **Seção recolhível Compliance / DPO (Opcional):** Os campos do Encarregado pelo Tratamento de Dados Pessoais (`dataProtection.name`, `email`, `address`) ficam dentro de um bloco recolhível `<details>` (**Compliance / DPO (Optional)**), sem bloqueios de validação `required` na Etapa 0.
- **Preservação em rascunhos e edições:** A seção permanece recolhida por padrão em novos projetos e se expande automaticamente ao editar um projeto existente que já possua dados de DPO salvos.

### Etapa 1 — Grade unificada de métodos de login

Ative qualquer combinação de fatores de autenticação em uma única grade da Etapa 1 antes de ajustar limiares de prova de vida (`livenessMinScore`, `compareMinScore`) e políticas de MFA:

- **OTP por telefone** (`SMS` / `WhatsApp`)
- **OTP por e-mail**
- **Magic Links**
- **Passkeys (FIDO2 / WebAuthn)**
- **Prova de vida biométrica**
- **HumanAuthn (Zero-Knowledge HumanID)** (`loginSettings.allowDirectHumanIdInput`) — integrado diretamente à grade principal de métodos de login e à pré-visualização ao vivo da tela de login.

---

## 2. Verifik Test Callback em um clique

Ao lado de **Redirect URL** (`integrations.redirectUrl`) e **OAuth Redirect URIs** (`projectFlow.oauth.redirectUris`), tanto no Assistente de Configuração (Etapa 2) quanto em **Project Detail → Integrations / OIDC**, clique em **Use Verifik Test Callback**:

- Preenche `${origin}/smart-access-callback` (por exemplo, `https://verifik.app/smart-access-callback`) como URL de redirecionamento pós-login e a adiciona a `oauth.redirectUris` caso ainda não esteja presente, exibindo feedback de status imediato na tela.
- Ao abrir a rota hospedada de callback, ela inspeciona o `code`/`state` OIDC ou tokens de login retornados e exibe um cartão dedicado **Step-Up Proof Received** com botão de cópia em um clique e claims JWT decodificados sempre que o retorno contiver `?step_up_proof=...&challenge_id=...`.

---

## 3. Playground Interativo de Step-Up

Em **Project Detail → Security**, teste a [Autenticação Step-Up](/verifik-pt/access/step-up-authentication/) ponta a ponta sem escrever código de backend repetitivo:

1. **Selecionar sujeito e ação:** Escolha um `AuthUser` existente (ou informe `email` / `authUserId`), selecione um `actionType` predefinido (`wire_transfer`, `change_email`, `delete_account`, `export_keys` ou personalizado) e edite o JSON de `actionMetadata`.
2. **Escolher métodos permitidos:** Alterne qualquer combinação dos 5 fatores suportados (`totp`, `passkey`, `face_liveness`, `human_id`, `kyc`).
3. **Autorizar Test Callback e iniciar:** Chama `POST /v3/auth/step-up`, exibe `challengeId`, `actionHash` e expiração, e fornece um link para abrir ou copiar `https://access.verifik.co/step-up/:challengeId?returnUrl=...`.
4. **Verificar token de prova:** Cole o `verifik.step_up+jwt` retornado de `/smart-access-callback` no painel **Verify Proof Token** para acionar `POST /v3/auth/step-up/verify` e inspecionar o status da verificação, `verifiedMethod`, `amr`, correspondência de `actionHash` e claims decodificados.

---

## 4. Inspetor de Registros de Login expandido

Em **Project Detail → Records**, cada evento `AppLogin` é exibido em uma tabela semântica responsiva (que se reorganiza em cartões empilhados em telas menores) com um inspetor de detalhes em `<dialog>` nativo exibindo:

- **Endereço IP e geolocalização**
- **Resumo do dispositivo, User-Agent e hash de impressão digital**
- **Selo de pontuação de bot e risco** (incluindo políticas de risco acionadas e status do Attack Mode vindos de `accessControlLog`)
- **Método de autenticação, `AMR` e nível `ACR`** (`aal1` / `aal2`)
- **Motivo da falha** para tentativas de login bloqueadas ou rejeitadas

---

## Guias relacionados

- [Visão geral da Access API](/verifik-pt/access/)
- [SDKs do SmartAccess (`@verifik/access*`)](/verifik-pt/access/sdks/)
- [API GA de Autenticação Step-Up](/verifik-pt/access/step-up-authentication/)
- [Portal de Segurança hospedado](/verifik-pt/access/security-portal/)
