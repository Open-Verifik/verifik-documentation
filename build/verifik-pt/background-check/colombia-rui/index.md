# Colombia — RUI Classification

> Query DNP Ventanilla Social Registro Universal de Ingresos (RUI) classification via GET /v2/co/rui.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-rui/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rui`

This endpoint is GET-only (query parameters). POST is also accepted with the same body fields.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | One of CC, CE, TI, PPT, PEP, RC. |
| `documentNumber` | `string` | Yes | — | Document number without spaces or punctuation (5–15 characters). Example: `10000001`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codMpio": "11001",
    "departamento": "BOGOTA D.C.",
    "documentNumber": "10000001",
    "documentType": "CC",
    "edad": "26",
    "grupRui": "A",
    "grupoIngresos": "Solo ingreso estimado",
    "municipio": "BOGOTA",
    "nivelRui": "A01",
    "nombre": "MARIA ELENA LOPEZ GARCIA",
    "sexo": "Femenino"
  },
  "signature": {
    "dateTime": "August 10, 2026 8:00 PM",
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
  "message": "documentType must be one of [CC, CE, TI, PPT, PEP, RC]"
}
```

Verifik queries the **Registro Universal de Ingresos (RUI)** via **DNP Ventanilla Social** using **`documentType`** and **`documentNumber`**.

> **INFO: Replaces SISBEN**
This product replaces the retired SISBEN lookup (`GET /v2/co/sisben`). Use **`GET /v2/co/rui`** for current income-group classification from Ventanilla Social.

## What this API returns

- **`grupoIngresos`** — income-group description when returned by the source
- **`grupRui`** / **`nivelRui`** — RUI group letter and classification level (for example `A` / `A01`)
- **Location** — `municipio`, `departamento`, `codMpio`
- **Person fields** — `nombre`, `sexo`, `edad` when present
- Document identifiers (`documentType`, `documentNumber`) and a **signed** Verifik response

## Notes

- **Sandbox**: use document numbers **`10000001`–`10000010`** (and standard sandbox error fixtures) to exercise classification responses without calling the live source.
- Treat responses as **sensitive personal data**; comply with Colombian privacy rules.
- Field presence can vary by source availability; always handle nulls for optional person/location fields.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/rui
```

- Query params: `documentType`, `documentNumber`
