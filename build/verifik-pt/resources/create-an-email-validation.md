# Criar uma validação de e-mail

> Crie uma nova solicitação de validação de e-mail
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations`

Uma validação de e-mail é uma instância no sistema da Verifik que permite processar e validar endereços de e-mail durante a autenticação e o cadastro. Esse processo garante a autenticidade dos e-mails dos usuários e oferece uma verificação segura por meio do envio de e-mails.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | O identificador único do projeto em que esta validação de e-mail será usada. Example: `project_123456789`. |
| `validationMethod` | `String` | Yes | — | O método de validação, definido como verificationCode ou oneTimeLink. |
| `email` | `String` | Yes | — | O endereço de e-mail que será validado (os espaços são removidos e o texto é convertido em minúsculas automaticamente). Example: `user@example.com`. |
| `type` | `String` | Yes | — | Tipo de validação: validation, login, onboarding ou oneTimeLink. |
| `expiresAt` | `String` | No | — | Data de expiração opcional do código de validação. Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | URL opcional de redirecionamento após a validação. Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | URL opcional de webhook para notificações de validação. Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | URL opcional de verificação de identidade. |
| `requires2FA` | `Boolean` | No | — | Indicador opcional que define se a autenticação de dois fatores é obrigatória. Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "sent",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 0,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid email address",
  "code": "INVALID_EMAIL"
}
```

#### `Content-Type`

**Tipo:** String
**Obrigatório:** Obrigatório
**Valor:** `application/json`

#### `Authorization`

**Tipo:** String
**Obrigatório:** Obrigatório
**Valor:** `Bearer {YOUR_ACCESS_TOKEN}`

### Valores de `validationMethod`

| Valor              | Descrição                                                            |
| ------------------ | ---------------------------------------------------------------------- |
| `verificationCode` | Envia um código OTP de 6 dígitos ao endereço de e-mail                        |
| `oneTimeLink`      | Envia um link de uso único ao endereço de e-mail                          |

### Características

- **Criação de validações**: cria novas validações de e-mail com configuração completa
- **Vários métodos**: suporte a códigos de verificação e links de uso único
- **Tipos de validação**: validação padrão, login, onboarding e links únicos
- **Configuração avançada**: URLs de redirecionamento, webhooks e autenticação de dois fatores
- **Segurança**: controle de tentativas, expiração e prevenção de abuso
- **Várias linguagens**: suporte a JavaScript, Python, PHP e Swift
- **Tratamento de erros**: respostas de erro detalhadas para diferentes cenários

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/email-validations
```

- Parâmetros do corpo: `project`, `validationMethod`, `email`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`
