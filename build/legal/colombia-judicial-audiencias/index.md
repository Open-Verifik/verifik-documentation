# Colombia — Judicial hearings by radicado

> List Rama Judicial hearings for a 23-digit radicado.
> Canonical docs: https://docs.verifik.co/legal/colombia-judicial-audiencias/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/audiencias`

Send a 23-digit radicado. Optional page.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | 23-digit radicado. Example: `11001999900120260012300`. |
| `page` | `string` | No | — | Result page. Page size is 20. Example: `1`. |

### Example Query

```json
{
  "radicado": "11001999900120260012300"
}
```

### Sample Responses

#### 200 found

Hearings found.

```json
{
  "data": {
    "found": true,
    "radicado": "11001999900120260012300",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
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

No hearings matched.

```json
{
  "data": {
    "found": false,
    "radicado": "11001999900120260012300",
    "hearings": [],
    "pagination": {
      "page": 1,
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

This endpoint lists hearings for one radicado, including status, schedule, court, room, and public join or recording links when available. Applicant contact fields are omitted. For a court calendar, use the [hearings agenda](/legal/colombia-judicial-audiencias-agenda).

Live calls cost **$0.10** when the lookup succeeds. Failed and not-found lookups are not charged.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/audiencias
```

No hearings returns HTTP 200 with `found: false`.

### Headers

| Name | Value | Description |
| --- | --- | --- |
| Accept | `application/json` | Response format. |
| Authorization | `Bearer <token>` | Client JWT. |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `radicado` | string | Yes | 23-digit radicado. | `11001999900120260012300` |
| `page` | string | No | Page number. | `1` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/audiencias", {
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

url = "https://api.verifik.co/v2/co/rama/audiencias"
params = {"radicado":"11001999900120260012300"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/audiencias?radicado=11001999900120260012300" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Response

#### 200 found

```json
{
  "data": {
    "found": true,
    "radicado": "11001999900120260012300",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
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
    "radicado": "11001999900120260012300",
    "hearings": [],
    "pagination": {
      "page": 1,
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

Sandbox returns one sample hearing for a valid 23-digit radicado.

### Notes

- `radicado` must be exactly 23 digits.
- Price: $0.10 per successful live lookup.
- Court calendar: [hearings agenda](/legal/colombia-judicial-audiencias-agenda).
