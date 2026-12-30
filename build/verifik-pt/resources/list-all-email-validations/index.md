# Listar todas as validações de e-mail

> Obtenha uma lista de todas as validações de e-mail, com filtragem e paginação opcionais
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-email-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations`

Este serviço retorna uma lista de todas as validações de e-mail, com filtragem e paginação opcionais. Você pode filtrar por projeto, status, tipo e outros parâmetros para encontrar validações específicas.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Número da página para paginação (padrão: 1). |
| `limit` | `Number` | No | — | Número de registros por página (padrão: 10, máx.: 100). |
| `project` | `String` | No | — | Filtrar por ID do projeto. |
| `status` | `String` | No | — | Filtrar por status: new, sent, validated, expired, failed. |
| `type` | `String` | No | — | Filtrar por tipo: validation, login, onboarding, oneTimeLink. |
| `email` | `String` | No | — | Filtrar por endereço de e-mail. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "populates[]": [
    "client",
    "project"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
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
      "status": "validated",
      "email": "user@example.com",
      "type": "validation",
      "validationMethod": "verificationCode",
      "expiresAt": "2024-01-15T11:30:00Z",
      "attempts": 1,
      "maxAttempts": 3,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:32:00Z",
      "validatedAt": "2024-01-15T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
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
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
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

- **Listagem completa**: retorna todas as validações de e-mail da sua conta
- **Paginação**: suporte a paginação com controle de página e limite
- **Filtragem avançada**: filtre por projeto, status, tipo e endereço de e-mail
- **Dados populados**: inclui informações relacionadas, como dados do cliente e do projeto
- **Vários estados**: filtre por status (new, sent, validated, expired, failed)
- **Várias linguagens**: suporte a JavaScript, Python, PHP e Swift
- **Informações detalhadas**: inclui tentativas, limites e datas de validação

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/email-validations
```

- Parâmetros de consulta: `page`, `limit`, `project`, `status`, `type`, `email`
