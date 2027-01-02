# Colombia — Judicial publications

> List Rama Judicial procedural publications by date range, court, place, category, or radicado.
> Canonical docs: https://docs.verifik.co/legal/colombia-judicial-publicaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/publicaciones`

fromDate and toDate are required. Optional filters: courtCode, department, city, category, radicado, page.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | Start date, YYYY-MM-DD. Example: `2026-12-01`. |
| `toDate` | `string` | Yes | — | End date, YYYY-MM-DD. Example: `2026-12-05`. |
| `courtCode` | `string` | No | — | Optional 12-digit court code. Example: `520013110004`. |
| `department` | `string` | No | — | Optional department filter. Example: `NARIÑO`. |
| `city` | `string` | No | — | Optional city filter. Example: `PASTO`. |
| `category` | `string` | No | — | Optional category name or numeric category id. Example: `Edictos`. |
| `radicado` | `string` | No | — | Optional 23-digit radicado. Narrows the court and keeps matching publications. Example: `11001999900120260012300`. |
| `page` | `string` | No | — | Result page. Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-12-01",
  "toDate": "2026-12-05",
  "courtCode": "520013110004"
}
```

### Sample Responses

#### 200 found

Publications found.

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
      "total": 1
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

No publications matched.

```json
{
  "data": {
    "found": false,
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
      "total": 0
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
  "message": "\"fromDate\" is required"
}
```

#### 409 category

Unknown category.

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

This endpoint lists procedural publications. Each row can include a stable id, category, court, publication date, document links, and process references read from the attached PDF. Detail and PDF fields are filled for the first 10 publications on the page.

Live calls cost **$0.10** when the lookup succeeds. Failed and not-found lookups are not charged.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/publicaciones
```

No matching publication returns HTTP 200 with `found: false`. An unknown category returns 409 `unknown_category`.

### Headers

| Name | Value | Description |
| --- | --- | --- |
| Accept | `application/json` | Response format. |
| Authorization | `Bearer <token>` | Client JWT. |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `fromDate` | string | Yes | YYYY-MM-DD. | `2026-12-01` |
| `toDate` | string | Yes | YYYY-MM-DD. | `2026-12-05` |
| `courtCode` | string | No | 12-digit court code. | `520013110004` |
| `department` | string | No | Department name. | `NARIÑO` |
| `city` | string | No | City name. | `PASTO` |
| `category` | string | No | Category name or id. | `Edictos` |
| `radicado` | string | No | 23-digit radicado. | `11001999900120260012300` |
| `page` | string | No | Page number. | `1` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/publicaciones", {
	params: {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"},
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

url = "https://api.verifik.co/v2/co/rama/publicaciones"
params = {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/publicaciones?fromDate=2026-12-01&toDate=2026-12-05&courtCode=520013110004" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Response

#### 200 found

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
      "total": 1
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
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
      "total": 0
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
  "message": "\"fromDate\" is required"
}
```

#### 409 category

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

Sandbox returns one sample publication and does not call the source. `fromDate` and `toDate` are still required.

### Notes

- Dates must be YYYY-MM-DD.
- Known category names include Edictos, Notificaciones por Estados, Sentencias, and Traslados especiales y ordinarios.
- A 23-digit radicado can be sent without courtCode; the first 12 digits are used as the court.
- Price: $0.10 per successful live lookup.
