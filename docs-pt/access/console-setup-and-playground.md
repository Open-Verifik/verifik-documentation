---
id: console-setup-and-playground
title: Assistente de configuração no Console e Playground
description: Inicie um projeto SmartAccess em menos de 30 segundos com campos de DPO opcionais, alternância unificada do HumanID, Test Callback em um clique, Playground Interativo de Step-Up e Inspetor de Registros de Login expandido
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

Ative qualquer combinação de métodos de login em uma única grade da Etapa 1 antes de definir as políticas de MFA:

- **OTP por telefone** (`SMS` / `WhatsApp`)
- **OTP por e-mail**
- **Links mágicos**
- **Chaves de acesso (FIDO2 / WebAuthn)**
- **Login com HumanID** (`loginSettings.humanId`): a opção de rosto e prova de vida. Precisa de um projeto que emita os HumanID. Veja [de onde vêm os HumanID](#human-id-source).

### Login com HumanID: escolha de onde vêm os HumanID {#human-id-source}

O login com HumanID é a opção de rosto e prova de vida do SmartAccess. As pessoas recebem o HumanID quando se cadastram, então o seu projeto do SmartAccess precisa saber qual projeto faz esse cadastro.

1. Nos métodos de login, ative **Login com HumanID**.
2. Em **De onde vêm os HumanID**, escolha o projeto do SmartEnroll que cadastra suas pessoas. Só os HumanID desse projeto podem entrar.
3. Se você ainda não tem um projeto do SmartEnroll, selecione **Criar um projeto do SmartEnroll**. Ele abre em uma nova aba. Depois volte e selecione **Atualizar lista**.

O projeto do SmartEnroll deve ser para pessoas, não para empresas, e deve:

- Estar publicado.
- Ter o HumanID ativado.
- Pedir um e-mail ou um telefone no cadastro e enviar um código por e-mail, SMS ou WhatsApp. Sem um código, ninguém prova que o contato é seu, então ele não serve para decidir quem entra.
- Não estar em modo demo. O modo demo aceita um código de teste fixo, então não serve para decidir quem entra.

A configuração não continua até que o projeto escolhido atenda a todas estas condições.

:::caution
Depois que você vincula um projeto do SmartEnroll, os novos HumanID dele só podem ser abertos pelo login da Verifik. Se você abre os HumanID desse projeto por conta própria pela API, não o vincule aqui.
:::

#### Configurar pela API

Salve a opção e o vínculo no fluxo do projeto do SmartAccess:

```json
{
  "loginSettings": {
    "humanId": true,
    "humanIdBilling": "active_user"
  },
  "security": {
    "linkedProjects": [
      { "project": "YOUR_SMARTENROLL_PROJECT_ID", "flowType": "onboarding", "target": "personal" }
    ]
  }
}
```

| `loginSettings.humanId` | Significado |
| --- | --- |
| `true` | O login com HumanID está ativado. O fluxo não pode ficar ativo sem uma fonte utilizável. |
| `false` | O login com HumanID está desativado, mesmo que haja uma fonte vinculada. |
| Não definido | Um projeto do SmartEnroll vinculado não conta como fonte. O login com HumanID só funciona com um projeto HumanAuthn vinculado. |

- Um projeto **HumanAuthn** também pode ser a fonte (`flowType: "humanAuthn"`). Ele deve estar ativo, pertencer à mesma conta, ter uma chave de verificador e não estar em modo demo.
- Um projeto do SmartEnroll recebe a chave de verificador automaticamente quando você o vincula com o login com HumanID ativado. A chave nunca é exibida.
- Salvar sem incluir `security.linkedProjects` mantém os vínculos já armazenados.
- `loginSettings.allowDirectHumanIdInput` é uma opção separada. Ela define se as pessoas podem apresentar o HumanID como imagem QR ou texto em vez de informar um e-mail ou um telefone.

Ao salvar o fluxo, a API pode responder:

- **HTTP `400` (`human_id_source_required`)**: O fluxo está ativo com o login com HumanID ativado e não há uma fonte utilizável vinculada.
- **HTTP `400` (`human_id_source_contact_not_verified`)**: O projeto do SmartEnroll vinculado não envia um código a um e-mail ou a um telefone no cadastro.
- **HTTP `400` (`human_id_source_demo_mode`)**: O projeto vinculado está em modo demo. Desative o modo demo nesse projeto.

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
