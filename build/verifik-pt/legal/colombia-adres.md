# Colombia — ADRES (BDUA affiliation)

> Query Colombian ADRES / BDUA health affiliation status via GET /v2/co/adres.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-adres/

### Endpoint

**GET** `https://api.verifik.co/v2/co/adres`

This endpoint is GET-only (query parameters).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | One of CC, CE, PA, PE, PEP, PPT. |
| `documentNumber` | `string` | Yes | — | Document number without spaces or punctuation. Example: `123456789`. |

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
    "affiliations": [
      {
        "affiliationType": "COTIZANTE",
        "effectiveDate": "01/02/2025",
        "endDate": "31/12/2999",
        "entity": "EPS EJEMPLO S.A.",
        "regime": "CONTRIBUTIVO",
        "status": "ACTIVO"
      }
    ],
    "arrayName": [
      "NOMBRE",
      "EJEMPLO"
    ],
    "department": "CUNDINAMARCA",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "NOMBRE",
    "fullName": "NOMBRE EJEMPLO",
    "lastName": "EJEMPLO",
    "municipality": "BOGOTA D.C."
  },
  "signature": {
    "dateTime": "August 10, 2026 3:00 PM",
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
  "message": "documentType must be one of [CC, CE, PA, PE, PEP, PPT]"
}
```

Verifik queries **ADRES** (*Administradora de los Recursos del Sistema General de Seguridad Social en Salud*) / **BDUA** affiliation status using **`documentType`** and **`documentNumber`**.

Use this endpoint when you need **EPS affiliation**, **regime**, and **status** from ADRES/BDUA. It is **not** the same as [`GET /v2/co/afiliaciones`](/legal/verify-colombian-affiliations), which returns a broader RUAF/SISPRO social-security bundle (EPS, ARL, pension, cajas, cesantías) and requires a document issue **`date`**.

## What this API returns

- **Identity** fields when present (`firstName`, `lastName`, `fullName`, `arrayName`, document type/number)
- **Location** (`department`, `municipality`) when returned by the source
- **`affiliations`** — array of affiliation rows with `status`, `entity` (EPS), `regime`, `effectiveDate`, `endDate`, `affiliationType`
- A **signed** Verifik response

## Notes

- **`affiliations`** may be empty or contain inactive historical rows depending on the source.
- Treat responses as **sensitive personal / health data**; comply with Colombian privacy rules.
- For the multi-block RUAF/SISPRO product (EPS + ARL + pension + …), use [`GET /v2/co/afiliaciones`](/legal/verify-colombian-affiliations) instead.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/adres
```

- Query params: `documentType`, `documentNumber`
