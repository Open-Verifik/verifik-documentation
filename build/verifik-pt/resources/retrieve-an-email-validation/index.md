# Obter uma validação de e-mail

> Obtenha um registro de validação de e-mail específico pelo seu identificador único
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-an-email-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations/{id}`

Este serviço retorna um registro de validação de e-mail específico pelo seu identificador único. A resposta inclui todos os detalhes do processo de validação, como status, informações do OTP e dados do projeto associado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Parâmetro de caminho com o id único. |

### Example Path Parameters

```json
{
  "id": "email_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "project",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "project": {
      "_id": "project_123456789",
      "name": "Example Project",
      "description": "Example project description"
    },
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "status": "validated",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 1,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z",
    "validatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "success": false,
  "error": "Email validation not found",
  "code": "EMAIL_VALIDATION_NOT_FOUND"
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

### Características

- **Consulta por ID**: obtenha uma validação de e-mail específica pelo ID único
- **Informações completas**: inclui todos os detalhes do processo de validação
- **Dados relacionados**: informações de cliente, projeto e fluxo de projeto
- **Status detalhado**: status atual, tentativas, limites e datas
- **Configuração**: URLs de redirecionamento, webhooks e configurações de segurança
- **Várias linguagens**: suporte a JavaScript, Python, PHP e Swift
- **Tratamento de erros**: respostas de erro detalhadas para diferentes cenários

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/email-validations/{id}
```

- Parâmetros de caminho: `id`
