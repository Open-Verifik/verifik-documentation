# Listar todas as validações de Vivacidade de documentos

> Obtenha uma lista paginada das validações de Vivacidade de documentos da sua conta, com filtragem e relacionamentos populados opcionais.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness`

Retorna uma lista paginada dos registros de validação de Vivacidade de documentos do seu cliente autenticado (ou do AppRegistration de onboarding ativo). Os campos imageUrl salvos são retornados automaticamente como URLs pré-assinadas de validade limitada.

- Consulta gratuita (0 créditos)
- Com paginação e filtros

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Número da página a ser obtida. Example: `1`. |
| `perPage` | `number` | No | `25` | Número de registros por página. Example: `10`. |
| `sort` | `string` | No | `-createdAt` | Ordem de classificação (por exemplo, `-createdAt`, `aggregatedScore`). |
| `where_isLive` | `boolean` | No | — | Filtrar pelo veredito geral (`true` ou `false`). |
| `where_appRegistration` | `string` | No | — | Filtrar pelo ObjectId do `AppRegistration` associado. |
| `populates[]` | `string[]` | No | — | Objetos relacionados opcionais a expandir (`client`, `appRegistration`). Values: `client`, `appRegistration`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_isLive": "false"
}
```

### Sample Responses

#### 200 OK

Lista paginada de registros de validação de Vivacidade de documentos.

```json
{
  "data": [
    {
      "_id": "69001b0d3440483cbaae2d69",
      "client": "68f18d25aafc7dbd2a0bd416",
      "imageSaved": false,
      "imageUrl": null,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayProbability": 0.085,
      "printedCopyProbability": 0.842,
      "portraitSubstitutionProbability": 0.911,
      "digitalManipulationProbability": 0.887,
      "isLive": false,
      "aggregatedScore": 0.085,
      "aggregateWarnings": [],
      "createdAt": "2026-12-08T17:31:00.000Z",
      "updatedAt": "2026-12-08T17:31:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401 / 403

Autenticação ausente ou permissão de leitura insuficiente.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/document-liveness
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de consulta: `page`, `perPage`, `sort`, `where_isLive`, `where_appRegistration`, `populates[]`
