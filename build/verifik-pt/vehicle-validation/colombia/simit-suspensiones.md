# SIMIT — Suspensões de CNH

> Consulte no SIMIT Colômbia suspensões ou cancelamentos da carteira pelo documento do titular.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/simit-suspensiones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/suspensiones`

Consulta no SIMIT informações sobre suspensão ou cancelamento da permissão para dirigir (e dados correlatos, quando a fonte retornar, como datas e resoluções). Identifique o titular com documentType e documentNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento do titular. Ex.: CC, PA, CE, TI, RC, NIT. |
| `documentNumber` | `string` | Yes | — | Número sem espaços nem pontuação. Se exceder o limite permitido, pode retornar 409. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "JUAN CARLOS",
    "lastName": "PEREZ LOPEZ",
    "fullName": "JUAN CARLOS PEREZ LOPEZ",
    "suspensiones": [
      {
        "numeroResolucion": "RES-2024-000123",
        "fechaSuspension": "2024/03/15",
        "estado": "VIGENTE",
        "motivo": "Sanción por acumulación de puntos"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 8, 2026 11:00 PM"
  },
  "id": "IDNT1"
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
  "message": "missing documentType. missing documentNumber"
}
```

### Observações

- O **SIMIT** é o sistema nacional de multas e sanções de trânsito da Colômbia.
- Os campos em **`data`** seguem o retorno do **SIMIT** (o exemplo é ilustrativo).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/suspensiones
```

- Parâmetros de consulta: `documentType`, `documentNumber`
