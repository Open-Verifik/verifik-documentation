# Colombia — Judicial process by radicado

> List every Rama Judicial process registered under a 20-25 digit radicado.
> Canonical docs: https://docs.verifik.co/legal/colombia-judicial-radicado/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/radicado`

Send a 20-25 digit radicado. Optional filters: onlyActive and page.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | 20-25 digit radicado. Digits only. Example: `11001999900120260012300`. |
| `onlyActive` | `string` | No | — | true or false. When true, only active processes. |
| `page` | `string` | No | — | Result page. Example: `1`. |

### Example Query

```json
{
  "radicado": "11001999900120260012300"
}
```

### Sample Responses

#### 200

Processes registered under the radicado.

```json
{
  "data": {
    "found": true,
    "pagination": {
      "page": "1",
      "pages": "1",
      "records": "1",
      "recordsPerPage": "20"
    },
    "processes": [
      {
        "departamento": "BOGOTÁ",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "esPrivado": false,
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "idConexion": "180",
        "idProceso": "90010001",
        "llaveProceso": "11001999900120260012300",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        }
      }
    ],
    "radicado": "11001999900120260012300"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

No record found.

```json
{
  "code": "NotFound",
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 params

Missing or invalid parameters.

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 source

Source unavailable.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 credits

Insufficient credits.

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

This endpoint returns every process registered under one radicado, including `idProceso` and `esPrivado`. Use `idProceso` on [process details](/legal/retrieve-details-of-a-legal-process-by-number).

Live calls cost **$0.10** when the lookup succeeds. Failed and not-found lookups are not charged.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/radicado
```

A match returns `found: true`, the process list, and pagination. A radicado with no processes returns 404.

### Headers

| Name | Value | Description |
| --- | --- | --- |
| Accept | `application/json` | Response format. |
| Authorization | `Bearer <token>` | Client JWT. |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `radicado` | string | Yes | 20-25 digit radicado. | `11001999900120260012300` |
| `onlyActive` | string | No | true or false. | `true` |
| `page` | string | No | Page number. | `1` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/radicado", {
	params: {"radicado":"11001999900120260012300"},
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

url = "https://api.verifik.co/v2/co/rama/radicado"
params = {"radicado":"11001999900120260012300"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/radicado?radicado=11001999900120260012300" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Response

#### 200

```json
{
  "data": {
    "found": true,
    "pagination": {
      "page": "1",
      "pages": "1",
      "records": "1",
      "recordsPerPage": "20"
    },
    "processes": [
      {
        "departamento": "BOGOTÁ",
        "despacho": "JUZGADO 001 CIVIL MUNICIPAL DE BOGOTÁ",
        "esPrivado": false,
        "fechaProceso": "2026-01-15T00:00:00",
        "fechaUltimaActuacion": "2026-11-20T00:00:00",
        "idConexion": "180",
        "idProceso": "90010001",
        "llaveProceso": "11001999900120260012300",
        "sujetosProcesales": {
          "demandante": "MATEO VERIFIK",
          "demandado": "PARTE DEMANDADA DEMO"
        }
      }
    ],
    "radicado": "11001999900120260012300"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 params

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 source

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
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
| Fixture | `radicado=11001999900120260012300` | 200 with one sample process |
| Invalid radicado | `radicado=123` | 409 `MissingParameter` |

### Notes

- `radicado` must be 20-25 digits.
- Private cases are included with `esPrivado: true`.
- Price: $0.10 per successful live lookup.
- Open the case file with [process details](/legal/retrieve-details-of-a-legal-process-by-number).
