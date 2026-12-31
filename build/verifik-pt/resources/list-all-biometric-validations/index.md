# Listar todas as validações biométricas

> Obtenha uma lista de registros de validação biométrica com base em filtros e parâmetros específicos
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-biometric-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations`

Obtenha uma lista paginada e filtrável dos registros de validação biométrica pertencentes ao seu cliente autenticado.

- Consulta gratuita (0 créditos)
- Com paginação e filtros

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Número da página (começa em `1`). |
| `perPage` | `number` | No | `20` | Itens por página. Example: `10`. |
| `offset` | `number` | No | — | Alternativa a `page` para pular registros. |
| `populates[]` | `string[]` | No | — | Entidades relacionadas a popular. Values: `client`, `project`, `projectFlow`. |
| `where_status` | `string` | No | — | Filtrar por status da validação. Values: `new`, `sent`, `validated`, `failed`, `expired`. Example: `validated`. |
| `where_type` | `string` | No | — | Filtrar por tipo de validação. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. Example: `login`. |
| `where_livenessSession` | `string` | No | — | Filtrar pelo ObjectId da sessão de prova de vida. |
| `in_status` | `string[]` | No | — | Filtrar por vários status (ex.: `in_status[]=validated&in_status[]=failed`). |
| `where>_createdAt` | `string` | No | — | Filtrar registros criados após uma data ISO (ex.: `2026-12-01`). |
| `sort` | `string` | No | `-createdAt` | Ordem de classificação (use o prefixo `-` para ordem decrescente). Example: `-createdAt`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "validated",
  "where_type": "login",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK

Lista paginada de validações biométricas.

```json
{
  "success": true,
  "data": [
    {
      "_id": "biometric_validation_123456789",
      "status": "validated",
      "identifier": "user@example.com",
      "type": "login",
      "livenessScore": 0.95,
      "riskScore": 0.05,
      "createdAt": "2026-12-09T10:30:00Z",
      "updatedAt": "2026-12-09T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### 401 Unauthorized

Token Bearer ausente ou inválido.

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/biometric-validations
```

- Cabeçalhos: `Accept: application/json`, `Authorization: Bearer <token>`
- Parâmetros de consulta: `page`, `perPage`, `offset`, `populates[]`, `where_status`, `where_type`, `where_livenessSession`, `in_status`, `where>_createdAt`, `sort`.
