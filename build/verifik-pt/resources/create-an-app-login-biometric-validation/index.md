# Criar uma validação biométrica de login

> Crie uma validação biométrica específica para o fluxo de login de aplicativo
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-login`

Crie uma validação biométrica específica para o fluxo de login de aplicativo

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | O identificador único do projeto em que esta validação biométrica será usada. Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | O identificador único da configuração do fluxo de projeto. Example: `507f1f77bcf86cd799439015`. |
| `identifier` | `string` | Yes | — | Um identificador único do usuário ou da sessão (por exemplo, e-mail, telefone ou ID personalizado). Example: `user@example.com`. |
| `type` | `string` | Yes | — | Deve ser definido como login para este endpoint. |
| `expiresAt` | `string` | No | — | Data de expiração opcional da sessão de validação. Example: `2024-12-31T23:59:59.000Z`. |
| `redirectUrl` | `string` | No | — | URL opcional de redirecionamento após a validação. Example: `https://yourapp.com/success`. |
| `webhookUrl` | `string` | No | — | URL opcional de webhook para notificações de validação. Example: `https://yourapp.com/webhook`. |
| `requires2FA` | `boolean` | No | — | Indicador opcional que define se a autenticação de dois fatores é obrigatória. Example: `false`. |
| `ipAddress` | `string` | No | — | Endereço IP opcional do usuário. Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | — | Indicador opcional para enviar o link de validação por e-mail. Example: `true`. |
| `email` | `string` | No | — | Endereço de e-mail para envio do link de validação (obrigatório se sendViaEmail for true). Example: `user@example.com`. |
| `language` | `string` | No | `s` | Idioma dos modelos de e-mail (en/es). O padrão é "en". |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "identifier": "user@example.com",
  "type": "login",
  "expiresAt": "2024-12-31T23:59:59.000Z",
  "redirectUrl": "https://yourapp.com/success",
  "webhookUrl": "https://yourapp.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "livenessSession": {
      "_id": "674de8df21c72be3cc42b8a7",
      "identifier": "user@example.com",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "active",
      "expiresAt": "2024-12-02T17:15:35.000Z",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "biometricValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "new",
      "livenessSession": "674de8df21c72be3cc42b8a7",
      "type": "login",
      "url": "https://access.verifik.co/sign-in/507f1f77bcf86cd799439011?type=liveness",
      "assignedCollection": "507f1f77bcf86cd799439016",
      "collectionCode": "col_12345",
      "redirectUrl": null,
      "webhook": null,
      "requires2FA": false,
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 403

```json
{
  "code": "token_not_right",
  "message": "403:token_not_right"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project"
}
```

#### 404

```json
{
  "code": "Project_not_found_or_featured_disabled",
  "message": "404:Project_not_found_or_featured_disabled"
}
```

### Visão geral

Uma validação biométrica é uma instância no sistema da Verifik que permite processar e validar a identidade dos usuários por reconhecimento facial e prova de vida durante o login. Este endpoint foi projetado especificamente para usuários que estão no meio de um fluxo de login de aplicativo.

### Recursos

- **Validação específica para login**: projetada especificamente para fluxos de validação biométrica de login de aplicativo
- **Prova de vida**: reconhecimento facial avançado com tecnologia antifalsificação
- **Sessões seguras**: criação automática de sessões seguras de prova de vida com expiração
- **Várias linguagens de programação**: suporte a JavaScript, Python, PHP e Swift
- **Integração com e-mail**: notificações opcionais por e-mail com links de validação
- **Suporte a webhook**: notificações em tempo real de eventos de validação
- **Modelos em vários idiomas**: modelos de e-mail em inglês e espanhol
- **Recursos de segurança**: rastreamento de endereço IP e suporte a 2FA

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations/app-login
```

- Parâmetros do corpo: `project`, `projectFlow`, `identifier`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`, `sendViaEmail`, `email`, `language`
