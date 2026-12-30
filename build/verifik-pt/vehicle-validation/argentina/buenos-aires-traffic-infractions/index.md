# Buenos Aires — Infrações de trânsito

> Consulte infrações de trânsito em Buenos Aires pela placa do veículo argentino.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/argentina/buenos-aires-traffic-infractions/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/buenos-aires/traffic-infractions`

Use este endpoint para verificar se uma placa possui infrações de trânsito em Buenos Aires. A resposta inclui a placa, total de registros, números de caso e auto, status, valores, autoridade emissora, datas e detalhes da infração quando registros forem encontrados.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Formato Mercosur AA-123-BB (envie AA123BB, sem espaços ou pontuação). |

### Example Query

```json
{
  "plate": "AA123BB"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "AA123BB",
    "totalRecords": "1",
    "infractions": [
      {
        "caseNumber": "BA-10000001",
        "actNumber": "ACT-10000001",
        "status": "Pendiente",
        "isExpired": false,
        "totalAmount": "10012501",
        "details": [
          {
            "article": "Ley 24.449",
            "description": "Exceso de velocidad"
          }
        ],
        "issuingAuthority": "Buenos Aires",
        "infractionDate": "2026-01-15T12:00:00.000Z",
        "issueDate": "2026-01-16T12:00:00.000Z",
        "dueDate": "2026-02-15T12:00:00.000Z"
      }
    ]
  },
  "signature": {
    "dateTime": "July 1, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Campos de resposta

| Campo | Tipo | Descrição |
| ----- | ---- | ----------- |
| `plate` | string | Placa normalizada. |
| `totalRecords` | string | Número de registros retornados pela fonte. |
| `infractions` | object[] | Registros de infrações associados à placa. |
| `infractions[].caseNumber` | string \| null | Número do caso. |
| `infractions[].actNumber` | string \| null | Número do auto. |
| `infractions[].status` | string \| null | Status público do caso. |
| `infractions[].isExpired` | boolean \| null | Indica se o registro está vencido. |
| `infractions[].totalAmount` | string \| null | Valor total retornado pela fonte. |
| `infractions[].details` | object[] | Artigos e descrições da infração. |

### Notas

- Este endpoint está limitado a registros de infrações de trânsito de Buenos Aires.
- `infractions` pode ser um array vazio quando a placa não possui infrações retornadas.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ar/buenos-aires/traffic-infractions
```

- Parâmetros de consulta: `plate`
