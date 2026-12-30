# 🇨🇴 Colômbia — Antecedentes judiciais (expedientes)

> Consulte expedientes judiciais na Colômbia por CC, cidade e número (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-judicial-records/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/juzgado/expedientes`

Envie documentType (somente CC), documentNumber e city na query (ex.: BOGOTA).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Apenas CC. |
| `documentNumber` | `string` | Yes | — | Número a consultar. Example: `1234567890`. |
| `city` | `string` | Yes | — | Código da cidade/circuito (ex.: BOGOTA, MEDELLIN). |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "city": "BOGOTA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1234567890",
    "city": "BOGOTA",
    "courtOfepms": "EPMS EXAMPLE",
    "filingNumber": "2024-000123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 3:55 PM"
  },
  "id": "ABC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

### Notas

- A API aceita apenas **`documentType`** **`CC`**.
- **`city`** deve ser um código suportado pela integração.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/juzgado/expedientes
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `city`
