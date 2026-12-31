# 🇦🇷 Argentina — RTO

> Consulte registros de inspeção RTO argentina pela placa do veículo.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/argentina/rto/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/rto`

Use este endpoint para consultar registros de inspeção RTO argentina pela placa. A resposta inclui resultado da inspeção, tipo de inspeção, datas de inspeção e vencimento, certificado, categoria de escalabilidade, centro de inspeção e tipo de alerta.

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
    "inspections": [
      {
        "plate": "AA123BB",
        "result": "CONDICIONAL",
        "inspectionType": "RTO",
        "inspectionDate": "2026-01-15",
        "expirationDate": "2027-01-15",
        "certificate": "RTO-10000001",
        "scalabilityCategory": "L",
        "inspectionCenter": "CENT UTN",
        "alertType": "danger"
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
| `totalRecords` | string | Número de registros RTO retornados. |
| `inspections` | object[] | Registros de inspeção RTO. |
| `inspections[].result` | string \| null | Resultado da inspeção. |
| `inspections[].inspectionType` | string \| null | Rótulo do tipo de inspeção. |
| `inspections[].inspectionDate` | string \| null | Data da inspeção. |
| `inspections[].expirationDate` | string \| null | Data de vencimento. |
| `inspections[].certificate` | string \| null | Identificador do certificado. |
| `inspections[].scalabilityCategory` | string \| null | Categoria de escalabilidade retornada pela fonte. |
| `inspections[].inspectionCenter` | string \| null | Nome do centro de inspeção. |
| `inspections[].alertType` | string \| null | Tipo de alerta da fonte quando disponível. |

### Notas

- Campos de data são normalizados quando a fonte retorna um valor dia/mês/ano reconhecível.
- Registros RTO são retornados como array `inspections` para lidar com múltiplos registros por placa.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ar/rto
```

- Parâmetros de consulta: `plate`
