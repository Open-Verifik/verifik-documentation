# Colombia — Judicial processes

> List Colombian judicial processes by document or by party name, with optional court and activity filters.
> Canonical docs: https://docs.verifik.co/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

Search Rama Judicial processes with one of two input groups: documentType + documentNumber, or name + personType.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Conditional | — | CC or NIT. Required with documentNumber. |
| `documentNumber` | `string` | Conditional | — | Document or NIT number. Required with documentType. Example: `10000001`. |
| `name` | `string` | Conditional | — | Party name, at least 3 characters. Required with personType. Do not send with the document group. Example: `Mateo Verifik`. |
| `personType` | `string` | Conditional | — | nat for a natural person, jur for a legal entity. Required with name. |
| `courtCode` | `string` | No | — | Optional court code filter. Example: `110019999001`. |
| `onlyActive` | `string` | No | — | true or false. When true, only active processes. |
| `page` | `string` | No | — | Result page. Digits only. Example: `1`. |
| `activeWithinDays` | `string` | No | — | Keep processes whose last action date is within this many days. Example: `30`. |

Send either documentType + documentNumber, or name + personType. Optional filters: courtCode, onlyActive, page, activeWithinDays.

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

Processes found.

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 empty

No processes matched. The list is empty.

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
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
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 params

Missing, mixed, or invalid parameters.

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 name lookup

The party name could not be resolved from the document.

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 too broad

The name matches more records than the court search will return.

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

This endpoint lists judicial processes for a person or company. Use the document group when you have a CC or NIT. Use the name group when you already know the party name. Follow a returned `idProceso` or `llaveProceso` with [process details](/legal/retrieve-details-of-a-legal-process-by-number).

Live calls cost **$0.30** when the lookup succeeds. Failed and not-found lookups are not charged.

## Input options

Send only one option group. Do not combine the groups in the same request.

### Option A: document

- `documentType`: `CC` or `NIT`
- `documentNumber`

### Option B: name

- `name` (minimum 3 characters)
- `personType`: `nat` or `jur`

### Optional filters, usable with either option

- `courtCode`, `onlyActive`, `page`, `activeWithinDays`

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/procesos
```

A successful call returns the consulted subject, the process list, and pagination. An empty list is still HTTP 200. If the document cannot be resolved to a name, the API returns 409 `name_lookup_failed` rather than an empty list.

### Headers

| Name | Value | Description |
| --- | --- | --- |
| Accept | `application/json` | Response format. |
| Authorization | `Bearer <token>` | Client JWT. |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `documentType` | string | Conditional | CC or NIT. Use with documentNumber. | `CC` |
| `documentNumber` | string | Conditional | Document number for option A. | `10000001` |
| `name` | string | Conditional | Party name for option B, minimum 3 characters. | `Mateo Verifik` |
| `personType` | string | Conditional | nat or jur. Required with name. | `nat` |
| `courtCode` | string | No | Optional court filter. | `110019999001` |
| `onlyActive` | string | No | true or false. | `true` |
| `page` | string | No | Page number. | `1` |
| `activeWithinDays` | string | No | Last-action window in days. | `30` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/procesos", {
	params: {"documentType":"CC","documentNumber":"10000001"},
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/rama/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Response

#### 200

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "90010001",
        "idConexion": "262",
        "llaveProceso": "11001999900120260012300",
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        },
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "1",
      "recordsPerPage": "20",
      "pages": "1",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 empty

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "10000001",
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
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 params

```json
{
  "code": "MissingParameter",
  "message": "missing documentType, documentNumber"
}
```

#### 409 name lookup

```json
{
  "code": "Conflict",
  "message": "name_lookup_failed"
}
```

#### 409 too broad

```json
{
  "code": "Conflict",
  "message": "too_much_information_to_process"
}
```

#### 409 source

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 timeout

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
}
```

#### 402 credits

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## Sandbox

A sandbox token returns the fixture below and does not deduct credits. Request validation still runs.

| Scenario | Parameters | Result |
| --- | --- | --- |
| Fixture list | `documentType=CC` and `documentNumber=10000001` | 200 with a sample process list |
| Name group | `name=Mateo Verifik` and `personType=nat` | 200 fixture; sandbox still builds a list |
| Missing group | Omit both groups | 409 `MissingParameter` |

### Notes

- Send only one input group. Mixing document fields with name fields returns 409.
- `documentType` must be `CC` or `NIT`.
- An empty match is HTTP 200 with `list: []`.
- Use `idProceso` on [process details](/legal/retrieve-details-of-a-legal-process-by-number).
- Price: $0.30 per successful live lookup.
