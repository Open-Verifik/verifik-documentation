# Colombia — SAMAI corporations

> List SAMAI corporation codes used to search administrative cases.
> Canonical docs: https://docs.verifik.co/legal/colombia-samai-corporaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/corporaciones`

No query parameters. Use a returned code on the SAMAI process search.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

Corporation catalog.

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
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

This endpoint returns the SAMAI corporation catalog as `code` and `name`. Pass `code` as `corporacion` on [SAMAI process search](/legal/colombia-samai-procesos).

Live calls cost **$0.10** when the lookup succeeds. Failed and not-found lookups are not charged.

### Endpoint

```http
GET https://api.verifik.co/v2/co/samai/corporaciones
```

The catalog is an array. An empty catalog is still a successful response if the source returns no rows.

### Headers

| Name | Value | Description |
| --- | --- | --- |
| Accept | `application/json` | Response format. |
| Authorization | `Bearer <token>` | Client JWT. |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| — | — | No | No parameters. | — |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/corporaciones", {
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

url = "https://api.verifik.co/v2/co/samai/corporaciones"
params = None
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/corporaciones" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Response

#### 200

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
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

Sandbox returns one sample corporation: `1100103` / `Consejo de Estado`.

### Notes

- No query parameters.
- Price: $0.10 per successful live lookup.
- Use the code on [SAMAI process search](/legal/colombia-samai-procesos).
