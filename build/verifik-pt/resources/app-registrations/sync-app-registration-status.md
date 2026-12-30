# Sincronizar o status de um registro de aplicativo

> Atualize o status e a etapa de um processo de registro de aplicativo
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/sync-app-registration-status/

### Endpoint

**PUT** `https://api.verifik.co/v2/app-registrations/{id}/sync`

O endpoint App Registration Sync atualiza o status e a etapa de um processo de registro de aplicativo. Ele é útil para sincronizar o status do registro, especialmente quando determinadas condições ou critérios foram atendidos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único do registro de aplicativo que você deseja sincronizar. É o _id retornado na criação do registro de aplicativo |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `step` | `string` | Yes | — | Especifica a etapa a ser atualizada. Valores válidos: skipKYC, instructions, signUpForm, basicInformation, document, liveness, form, end |
| `status` | `string` | Yes | — | O novo status do registro. Os valores válidos dependem da etapa. Para skipKYC: COMPLETED_WITHOUT_KYC. Para instructions, signUpForm, basicInformation, document, liveness, form: ONGOING. Para end: COMPLETED, FAILED ou NEEDS_MANUAL_VERIFICATION |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "step": "end",
  "status": "COMPLETED"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "John",
    "lastName": "Doe",
    "fullName": "John Doe",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "mandatory",
      "liveness": "mandatory",
      "form": "skip"
    },
    "appRegistrationId": "507f1f77bcf86cd799439011",
    "status": "ONGOING"
  }
}
```

#### 409

```json
{
  "code": "Conflict",
  "message": "signUpForm_validation_not_passed"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 500

```json
{
  "code": "step_not_supported",
  "message": "500:step_not_supported"
}
```

> **WARNING**
O token JWT que você deve usar ao executar o `Sync` é fornecido na criação do `App Registration`. Use o token retornado ao criar um [registro de aplicativo](/verifik-pt/resources/app-registrations/create-an-app-registration) para autenticar esta requisição.

### Opções de etapa e combinações de status

#### Etapa `skipKYC`

**Status:** `COMPLETED_WITHOUT_KYC`

**Descrição:** pular a verificação KYC

**O que acontece:**
- Valida os requisitos do formulário de cadastro
- Atualiza o status para ONGOING se as etapas de KYC não forem obrigatórias
- Envia os dados para a integração com o HubSpot
- Retorna a resposta do formulário de cadastro com um token

**Observação:** esta etapa só funciona se nenhuma das etapas de KYC (basicInformation, document, form, liveness) estiver definida como "mandatory" na configuração do fluxo de projeto.

> **WARNING**
**IMPORTANTE**: a etapa `skipKYC` é essencial para fluxos do tipo `onboarding`, pois fornece o token de autenticação de que os usuários precisam para entrar no seu sistema. É esse token que dá a eles acesso ao seu aplicativo.

#### Etapa `instructions`

**Status:** `ONGOING`

**Descrição:** continuar com as instruções

**O que acontece:**
- Atualiza o status para ONGOING
- Avança para a próxima etapa do fluxo

#### Etapa `signUpForm`

**Status:** `ONGOING`

**Descrição:** continuar com o formulário de cadastro

**O que acontece:**
- Valida os requisitos do formulário de cadastro
- Atualiza o status para ONGOING
- Retorna a resposta do formulário de cadastro com um token

#### Etapa `basicInformation`

**Status:** `ONGOING`

**Descrição:** continuar com as informações básicas

**O que acontece:**
- Atualiza o status para ONGOING
- Avança para a próxima etapa do fluxo

#### Etapa `document`

**Status:** `ONGOING`

**Descrição:** continuar com a verificação do documento

**O que acontece:**
- Atualiza o status para ONGOING
- Retorna a resposta do formulário de cadastro com um token

#### Etapa `liveness`

**Status:** `ONGOING`

**Descrição:** continuar com a prova de vida

**O que acontece:**
- Atualiza o status para ONGOING
- Retorna a resposta da prova de vida com um token

#### Etapa `form`

**Status:** `ONGOING`

**Descrição:** continuar com o preenchimento do formulário

**O que acontece:**
- Atualiza o status para ONGOING
- Avança para a próxima etapa do fluxo

#### Etapa `end` ⭐ **ESSENCIAL PARA FLUXOS DE ONBOARDING**

**Status:** `COMPLETED`, `FAILED` ou `NEEDS_MANUAL_VERIFICATION`

**Descrição:** concluir o registro com sucesso

**O que acontece:**
- **Valida todos os campos e verificações obrigatórios**
- **Atualiza o status para COMPLETED, FAILED ou NEEDS_MANUAL_VERIFICATION**
- **Retorna o token de autenticação para o login do usuário**
- Envia os dados de conclusão para a integração com o HubSpot
- Aciona eventos de webhook

> **WARNING**
**IMPORTANTE**: a etapa `end` é essencial para fluxos do tipo `onboarding`, pois fornece o token de autenticação de que os usuários precisam para entrar no seu sistema. Sem concluir esta etapa, eles não conseguem acessar suas contas.

### Notas

- **Não é uma URL hospedada de retomada**: este endpoint atualiza a etapa e o status **dentro** de uma sessão ativa. Ele não gera `https://access.verifik.co/verify/{projectId}?token=...`. Para levar um usuário de volta ao SmartEnroll hospedado, use [Reenviar um link de registro de aplicativo](/verifik-pt/resources/app-registrations/resend-an-app-registration-link).
- **Geração de token**: a etapa `end` é a única que garante a geração de token para a autenticação do usuário
- **Requisitos de validação**: cada etapa pode ter requisitos de validação específicos que devem ser atendidos
- **Lógica para pular o KYC**: só é possível pular o KYC se nenhuma etapa de verificação obrigatória estiver configurada
- **Integração com webhook**: todas as mudanças de status disparam eventos de webhook, se configurados no fluxo de projeto
- **Controle do fluxo de status**:
  - `ONGOING` - Continua o processo de registro para a próxima etapa
  - `COMPLETED` - Finaliza o registro e concede acesso total
  - `FAILED` - Marca o registro como malsucedido, mas ainda fornece o token de acesso
  - `NEEDS_MANUAL_VERIFICATION` - Exige revisão humana antes da conclusão

### Casos de uso comuns

- **Concluir o registro**: use a etapa `end` com o status `COMPLETED` para finalizar o registro do usuário
- **Pular a verificação**: use a etapa `skipKYC` para dispensar os requisitos de verificação quando apropriado
- **Revisão manual**: use a etapa `end` com o status `NEEDS_MANUAL_VERIFICATION` para registros sinalizados
- **Progressão das etapas**: use as etapas intermediárias para conduzir os usuários pelo fluxo de registro

Este endpoint oferece controle completo sobre o processo de registro de aplicativo, permitindo gerenciar o avanço dos usuários, tratar casos excepcionais e garantir a geração correta do token de autenticação nos fluxos de onboarding.

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/app-registrations/{id}/sync
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `step`, `status`
