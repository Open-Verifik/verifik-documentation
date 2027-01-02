# Colombia — TYBA process search

> Search TYBA judicial processes by document type and number, with optional page detail.
> Canonical docs: https://docs.verifik.co/legal/colombia-tyba-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/tyba/procesos`

Send documentType and documentNumber. Optional: page, includeDetail, radicado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, NIT, CE, TI, PA, RC, PEP, or PPT. |
| `documentNumber` | `string` | Yes | — | Document number, maximum 15 characters. Example: `10000001`. |
| `page` | `string` | No | — | Result page. Each page has up to 100 rows. |
| `includeDetail` | `string` | No | — | true or false. When true, also send radicado to load subjects and actions. |
| `radicado` | `string` | No | — | 23-digit radicado that appears on the requested page. Example: `05001999900020060014800`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200 found

Processes found.

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 detail

includeDetail returned subjects and actions.

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": {
      "radicado": "05001999900020060014800",
      "caseType": "Ordinario",
      "caseClass": "Conflicto de Competencia",
      "department": "ANTIOQUIA",
      "city": "MEDELLIN",
      "court": "TRIBUNAL DEMO",
      "subjects": [
        {
          "role": "Demandante",
          "summoned": "No",
          "documentType": "CC",
          "documentNumber": "10000001",
          "name": "MATEO VERIFIK",
          "registeredAt": "2026-01-15"
        }
      ],
      "actions": [
        {
          "cycle": "1",
          "actionType": "AUTO",
          "actionDate": "2026-02-01",
          "registeredAt": "2026-02-02"
        }
      ]
    },
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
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

No processes on this page.

```json
{
  "data": {
    "found": false,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 0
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

Missing or invalid parameters.

```json
{
  "code": "MissingParameter",
  "message": "\"documentNumber\" is required"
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

This endpoint returns one page of TYBA processes for a document. Private rows are included with `private: true` and cannot be opened for detail. When `includeDetail=true` and `radicado` is a public row on that page, the response also includes subjects and actions. If that radicado is missing or private, `detail` is null.

Live calls cost **$0.15** when the lookup succeeds. Failed and not-found lookups are not charged.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/tyba/procesos
```

A page with no rows returns HTTP 200 with `found: false`. Large result sets can span many pages; request one page at a time.

### Headers

| Name | Value | Description |
| --- | --- | --- |
| Accept | `application/json` | Response format. |
| Authorization | `Bearer <token>` | Client JWT. |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `documentType` | string | Yes | CC, NIT, CE, TI, PA, RC, PEP, or PPT. | `CC` |
| `documentNumber` | string | Yes | Maximum 15 characters. | `10000001` |
| `page` | string | No | Page number. | `1` |
| `includeDetail` | string | No | true or false. | `true` |
| `radicado` | string | Conditional | Required when includeDetail is true. | `05001999900020060014800` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/tyba/procesos", {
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

url = "https://api.verifik.co/v2/co/rama/tyba/procesos"
params = {"documentType":"CC","documentNumber":"10000001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/tyba/procesos?documentType=CC&documentNumber=10000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Response

#### 200 found

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 detail

```json
{
  "data": {
    "found": true,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [
      {
        "radicado": "05001999900020060014800",
        "caseClass": "Conflicto de Competencia",
        "department": "ANTIOQUIA",
        "city": "MEDELLIN",
        "court": "TRIBUNAL DEMO",
        "private": false
      }
    ],
    "detail": {
      "radicado": "05001999900020060014800",
      "caseType": "Ordinario",
      "caseClass": "Conflicto de Competencia",
      "department": "ANTIOQUIA",
      "city": "MEDELLIN",
      "court": "TRIBUNAL DEMO",
      "subjects": [
        {
          "role": "Demandante",
          "summoned": "No",
          "documentType": "CC",
          "documentNumber": "10000001",
          "name": "MATEO VERIFIK",
          "registeredAt": "2026-01-15"
        }
      ],
      "actions": [
        {
          "cycle": "1",
          "actionType": "AUTO",
          "actionDate": "2026-02-01",
          "registeredAt": "2026-02-02"
        }
      ]
    },
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 1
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
    "found": false,
    "documentType": "CC",
    "documentNumber": "10000001",
    "processes": [],
    "detail": null,
    "pagination": {
      "page": 1,
      "totalPages": 1,
      "totalRows": 0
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
  "message": "\"documentNumber\" is required"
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

Sandbox returns one sample public process and leaves `detail` as null, even when `includeDetail=true`.

### Notes

- `documentType` must be one of CC, NIT, CE, TI, PA, RC, PEP, PPT.
- `documentNumber` may be at most 15 characters.
- Price: $0.15 per successful live lookup.
