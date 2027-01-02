# Colombia — Fiscalía case lookup

> Look up a public Fiscalía case by noticia criminal number.
> Canonical docs: https://docs.verifik.co/legal/colombia-fiscalia-caso/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fiscalia/caso`

Send registrationNumber with 21 or 23 digits.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `registrationNumber` | `string` | Yes | — | Noticia criminal number, 21 or 23 digits. Example: `11001999900020260012345`. |

### Example Query

```json
{
  "registrationNumber": "11001999900020260012345"
}
```

### Sample Responses

#### 200

Public case found.

```json
{
  "data": {
    "caseId": "1001",
    "registrationNumber": "11001999900020260012345",
    "status": "ACTIVO",
    "stage": "INDAGACIÓN",
    "law": "Ley 906",
    "office": "FISCALÍA DEMO",
    "unit": "UNIDAD DEMO",
    "section": "DIRECCIÓN SECCIONAL DEMO",
    "department": "CUNDINAMARCA",
    "city": "BOGOTÁ",
    "assignedAt": "2026-01-10",
    "factsDate": "2026-01-02",
    "factsDepartment": "CUNDINAMARCA",
    "factsCity": "BOGOTÁ",
    "lastAction": "ACTUACIÓN DEMO",
    "lastActionAt": "2026-06-01",
    "lastActionRegisteredAt": "2026-06-02",
    "offences": [
      {
        "offence": "DELITO DEMO",
        "qualifier": "NINGUNO",
        "status": "ACTIVO",
        "flag": "SI"
      }
    ],
    "actions": [
      {
        "date": "01-JAN-26",
        "name": "ACTUACIÓN DEMO"
      }
    ]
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
  "message": "not_found"
}
```

#### 409 params

Missing or invalid parameters.

```json
{
  "code": "MissingParameter",
  "message": "\"registrationNumber\" is required"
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

This endpoint returns a public criminal case: status, stage, law, office, unit, location, offences, and actions. Cases that are not publicly available return 404 with no case fields.

Live calls cost **$0.10** when the lookup succeeds. Failed and not-found lookups are not charged.

### Endpoint

```http
GET https://api.verifik.co/v2/co/fiscalia/caso
```

A public match returns the case record. A missing or withheld case returns 404 `not_found`.

### Headers

| Name | Value | Description |
| --- | --- | --- |
| Accept | `application/json` | Response format. |
| Authorization | `Bearer <token>` | Client JWT. |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `registrationNumber` | string | Yes | 21 or 23 digits. | `11001999900020260012345` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/fiscalia/caso", {
	params: {"registrationNumber":"11001999900020260012345"},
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

url = "https://api.verifik.co/v2/co/fiscalia/caso"
params = {"registrationNumber":"11001999900020260012345"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/fiscalia/caso?registrationNumber=11001999900020260012345" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Response

#### 200

```json
{
  "data": {
    "caseId": "1001",
    "registrationNumber": "11001999900020260012345",
    "status": "ACTIVO",
    "stage": "INDAGACIÓN",
    "law": "Ley 906",
    "office": "FISCALÍA DEMO",
    "unit": "UNIDAD DEMO",
    "section": "DIRECCIÓN SECCIONAL DEMO",
    "department": "CUNDINAMARCA",
    "city": "BOGOTÁ",
    "assignedAt": "2026-01-10",
    "factsDate": "2026-01-02",
    "factsDepartment": "CUNDINAMARCA",
    "factsCity": "BOGOTÁ",
    "lastAction": "ACTUACIÓN DEMO",
    "lastActionAt": "2026-06-01",
    "lastActionRegisteredAt": "2026-06-02",
    "offences": [
      {
        "offence": "DELITO DEMO",
        "qualifier": "NINGUNO",
        "status": "ACTIVO",
        "flag": "SI"
      }
    ],
    "actions": [
      {
        "date": "01-JAN-26",
        "name": "ACTUACIÓN DEMO"
      }
    ]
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
  "message": "not_found"
}
```

#### 409 params

```json
{
  "code": "MissingParameter",
  "message": "\"registrationNumber\" is required"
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
| Fixture | `registrationNumber=11001999900020260012345` | 200 with a sample case |
| Not found | `registrationNumber=11001999900020260012404` | 404 because the sandbox fixture ends in 404 |
| Invalid length | `registrationNumber=123` | 409 `MissingParameter` |

### Notes

- `registrationNumber` must be 21 or 23 digits.
- Withheld cases return the same 404 as a missing case.
- Price: $0.10 per successful live lookup.
