# Colombia — RUES business lookup (v2 path)

> Alias of the public RUES v3 lookup. GET /v2/co/rues requires documentType=NIT, category, and documentNumber.
> Canonical docs: https://docs.verifik.co/business-validation/colombia-rues-v2/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rues`

Alias of the public RUES v3 lookup. GET /v2/co/rues requires documentType=NIT, category, and documentNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Must be NIT. |
| `documentNumber` | `string` | Yes | — | Tax ID digits (punctuation is stripped server-side). Example: `900265177`. |
| `category` | `string` | Yes | — | Required RUES line. One of RM, PROP, RUNEOL, RNT, ESAL, RESAL, JUEGOS, EXTRANJERAS. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "900265177",
  "category": "RM"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "dateTime": "…",
    "message": "Certified by Verifik.co"
  }
}
```

**`GET /v2/co/rues`** is an alias of the public catalog feature **Colombia — RUES business lookup (v3)** ([`GET /v3/co/rues`](/business-validation/colombia-rues-v3)). It is not a separate `nit`-only API. Send the same required query parameters as v3.

For a full dossier, use [RUES Complete (v3)](/business-validation/rues-complete-v3) (`GET /v3/co/rues-complete`). `GET /v2/co/rues/complete` is outside the current public catalog.

## Which endpoint should I use?

| | **`GET /v2/co/rues`** (alias of v3 basic) | **`GET /v3/co/rues-complete`** |
| --- | --- | --- |
| **Purpose** | Category summary | **Complete** business information |
| **Parameters** | `documentType`=`NIT`, required `category`, `documentNumber` | **Same** |
| **Catalog list price** | **$0.30** per call | **$0.40** per call |

### Notes

- Catalog name: **Colombia — RUES business lookup (v3)** (`colombia_api_rues_v3`). List price **$0.30** per call. Subscribed plans can be lower on this API.
- Prefer the canonical path **`GET /v3/co/rues`**. See [RUES business lookup (v3)](/business-validation/colombia-rues-v3) and [RUES Complete (v3)](/business-validation/rues-complete-v3).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/rues
```

- Query params: `documentType`, `documentNumber`, `category`
