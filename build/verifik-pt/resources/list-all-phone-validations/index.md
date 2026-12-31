# Listar Todas as Validações de Telefone

> Recupere uma lista de todas as validações de telefone com filtragem e paginação opcionais
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-phone-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/phone-validations`

Este serviço recupera uma lista de todas as validações de telefone com filtragem e paginação opcionais. Você pode filtrar por projeto, status, tipo e outros parâmetros para encontrar validações de telefone específicas.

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
| `status` | `String` | No | — | Filtrar por status: new, sent, validated, failed. |
| `type` | `String` | No | — | Filtrar por tipo: validation, login, onboarding. |
| `countryCode` | `String` | No | — | Filtrar por código do país. Example: `+1`. |
| `phone` | `String` | No | — | Filtrar por número de telefone. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "countryCode": "+1",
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
      "status": "validated",
      "countryCode": "+1",
      "phone": "1234567890",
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

## Recursos

- **Listagem completa**: Recupera todas as validações de telefone da sua conta
- **Paginação**: Suporte a paginação com controle de página e limite
- **Filtragem avançada**: Filtre por projeto, status, tipo, código do país e número de telefone
- **População de dados**: Inclua informações relacionadas, como dados de cliente e projeto
- **Vários estados**: Filtre por status (new, sent, validated, failed)
- **Códigos de país**: Filtragem específica por código internacional do país
- **Vários idiomas**: Suporte a JavaScript, Python, PHP e Swift
- **Informações detalhadas**: Inclui tentativas, limites e timestamps de validação

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/phone-validations
```

- Parâmetros de consulta: `page`, `limit`, `project`, `status`, `type`, `countryCode`, `phone`
