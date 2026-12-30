# Recuperar uma Validação de Telefone

> Recupere um registro específico de validação de telefone usando seu identificador único
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-phone-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/phone-validations/{id}`

Este serviço recupera um registro específico de validação de telefone usando seu identificador único. A resposta inclui todos os detalhes sobre o processo de validação de telefone, incluindo status, informações do OTP e dados do projeto associado. Este endpoint é útil para verificar o status atual de uma validação de telefone ou recupe…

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
  "id": "phone_validation_123456789"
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
    "_id": "phone_validation_123456789",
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
    "countryCode": "+1",
    "phone": "1234567890",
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
  "error": "Phone validation not found",
  "code": "PHONE_VALIDATION_NOT_FOUND"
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

## Recursos

- **Recuperação por ID**: Obtenha uma validação de telefone específica usando seu ID único
- **Informações completas**: Inclui todos os detalhes do processo de validação
- **Dados relacionados**: Informações de cliente, projeto e fluxo de projeto
- **Status detalhado**: Status atual, tentativas, limites e timestamps
- **Configuração**: URLs de redirecionamento, webhooks e configurações de segurança
- **Códigos de país**: Informações completas de código de país e número
- **Vários idiomas**: Suporte a JavaScript, Python, PHP e Swift
- **Tratamento de erros**: Respostas de erro detalhadas para diferentes cenários

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/phone-validations/{id}
```

- Parâmetros de caminho: `id`
