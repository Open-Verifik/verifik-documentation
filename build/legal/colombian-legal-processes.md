# Colombia — Judicial processes

> List judicial processes linked to a Colombian person or company (CC or NIT) via Rama Judicial.
> Canonical docs: https://docs.verifik.co/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

Send documentType and documentNumber as query parameters.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC (citizen) or NIT (company tax ID). |
| `documentNumber` | `string` | Yes | — | Document or NIT number to search. Example: `123456789`. |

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
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "123456789",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "123456789",
        "idConexion": "262",
        "llaveProceso": "110014003XXXXXXXXX",
        "fechaProceso": "2007-09-21T00:00:00",
        "fechaUltimaActuacion": "2010-11-27T00:00:00",
        "despacho": "JUZGADO XXX CIVIL MUNICIPAL DE BOGOTÁ ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": [
          "Demandante: XXXXXX  XXXXX XXXX ",
          "Demandado: XXXX XXXX XXXX XXXX "
        ],
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "21",
      "recordsPerPage": "20",
      "pages": "2",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "March 3, 2022 3:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABC12"
}
```

#### 200 (empty list)

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "123456789",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "August 31, 2022 3:31 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "XYZ99"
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
  "message": "Validation error (e.g. missing query parameter or documentType not CC or NIT)."
}
```

Verifik’s **Judicial processes** endpoint returns a **list of legal processes** from Colombia’s judicial system for a given **CC** (natural person) or **NIT** (company). Typical fields include process dates, last action, court office (**despacho**), department, and **sujetosProcesales**, with **pagination** when there are many matches.

## Features

- **Process list** with court, dates, parties, and privacy flag where returned by the source
- **Pagination** metadata when the registry returns multiple pages
- **CC and NIT** supported for natural persons and companies

## Use Cases

- **Legal research** and litigation background on people or businesses
- **Due diligence** and compliance in Colombia

### Notes

- **`documentType`** must be **`CC`** or **`NIT`** (validated by the API).
- Source lookups use **name-based** judicial queries; occasional **misses or empty lists** are possible even with valid IDs.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/procesos
```

- Query params: `documentType`, `documentNumber`
