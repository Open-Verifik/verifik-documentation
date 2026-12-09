# Colombia — RUES business lookup (v3)

> Query Colombia’s RUES registry by NIT with category-specific basic data via GET /v3/co/rues.
> Canonical docs: https://docs.verifik.co/business-validation/colombia-rues-v3/

Verifik queries **RUES** (*Registro Único Empresarial y Social*) for a Colombian legal entity using **`NIT`**, a **registry category**, and returns a **normalized basic record** for that category (commercial registry, RUP proponent, tourism, non-profits, etc.). This is the **lighter** **`/v3/co/rues`** integration; use **`/v3/co/rues-complete`** when you need the **full** dossier (representatives, economic activities, establishments, and more).

## Which endpoint should I use?

| | **`GET /v3/co/rues`** (this API) | **`GET /v3/co/rues-complete`** |
| --- | --- | --- |
| **Purpose** | Quick **summary** per registry category | **Complete** business dossier |
| **Typical fields** | Category-specific core fields (name, NIT, status, chamber, etc.) | Full registry blocks including representatives and activities |
| **Parameters** | `documentType` (**`NIT`**), `documentNumber`, required `category` | **Same** |
| **Catalog pricing** | List price **$0.30** per call (SmartCheck price **$0.30**). Subscribed plans can be lower. | List price **$0.40** per call (SmartCheck price **$0.40**). Subscribed plans can be lower. |

See [RUES Complete Business Validation (v3)](/business-validation/rues-complete-v3) for the full extract.

## What this API returns

- **Category-specific** summary fields (e.g. for **RM**: business name, NIT with DV, chamber, matrícula state, organization type—see live responses)
- Data mapped through the RUES response schema used in the integration
- **Caching** may apply
- A **signed** Verifik response

## API reference

### Endpoint

```
GET https://api.verifik.co/v3/co/rues
```

**GET** with **query parameters** only on this route. For the **full** extract, use **`GET /v3/co/rues-complete`** (same parameters).

Query: **`documentType`** (**`NIT`** only), **`documentNumber`**, and required **`category`**.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | Must be **`NIT`**. |
| `documentNumber` | string | yes | Tax ID digits (punctuation is stripped server-side). |
| `category` | string | yes | Required RUES line. One of **`RM`**, **`PROP`**, **`RUNEOL`**, **`RNT`**, **`ESAL`**, **`RESAL`**, **`JUEGOS`**, **`EXTRANJERAS`**. |

### Request

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v3/co/rues", {
	params: {
		documentType: "NIT",
		documentNumber: "800096561",
		category: "RM",
	},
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

url = "https://api.verifik.co/v3/co/rues"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "NIT", "documentNumber": "800096561", "category": "RM"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
	"data": {
		"businessName": "EXAMPLE SAS",
		"documentNumber": "800096561",
		"documentType": "NIT",
		"fullNit": "800096561-7",
		"location": "…",
		"organizationType": "…",
		"status": "ACTIVA",
		"category": "RM",
		"registration": "…",
		"chamberCode": "…"
	},
	"signature": {
		"dateTime": "January 16, 2024 3:44 PM",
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
	"message": "documentType must be [NIT]"
}
```

## Features

- **NIT-only** validation at the API layer
- **Category** selection for RM, PROP, tourism (RNT), ESAL, etc.
- **v3** RUES elastic API integration (see module comments for behaviour per category)

## Use cases

- **KYB** and **vendor** screening
- **Registry confirmation** before opening a full RUES Complete pull

### Notes

- **`category`** is required. Allowed values are **`RM`**, **`PROP`**, **`RUNEOL`**, **`RNT`**, **`ESAL`**, **`RESAL`**, **`JUEGOS`**, and **`EXTRANJERAS`**.
- This endpoint returns a **summary**, not the full RUES dossier. For representatives, activities, and establishments, use **`GET /v3/co/rues-complete`** ([RUES Complete (v3)](/business-validation/rues-complete-v3)).
- **`GET /v2/co/rues`** is an alias of this public feature and uses the same required query parameters (`documentType`, `category`, `documentNumber`). Prefer **`GET /v3/co/rues`** for new work. The older `nit`-only contract is not in the public catalog.
- RUES availability and captcha/rate behaviour can produce **404** / **409** / **5xx** errors depending on upstream state.
