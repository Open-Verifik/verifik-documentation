# Colombia — RUES complete lookup (v2, legacy)

> Complete Colombian business information from RUES by NIT via GET /v2/co/rues/complete.
> Canonical docs: https://docs.verifik.co/business-validation/colombia-rues-complete-v2/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rues/complete`

Complete Colombian business information from RUES by NIT via GET /v2/co/rues/complete.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `nit` | `string` | Yes | — | Company tax ID (NIT), without spaces or punctuation. Example: `1121329661`. |

### Example Query

```json
{
  "nit": "1121329661"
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

Retrieves **complete** Colombian business information from the RUES registry by **NIT** (legacy **v2** API). Includes more detail than `GET /v2/co/rues`. For new integrations, use [RUES Complete (v3)](/business-validation/rues-complete-v3).

## Which endpoint should I use? (v2)

| | **`GET /v2/co/rues`** | **`GET /v2/co/rues/complete`** (this API) |
| --- | --- | --- |
| **Purpose** | Basic summary | **Full** dossier (representatives, activities, etc.) |
| **Parameter** | `nit` | `nit` |
| **Catalog pricing** | Lower | Higher because more official data is aggregated |

### Notes

- **Pricing:** costs more than **`GET /v2/co/rues`** due to additional RUES detail in one response.
- **Legacy:** prefer **v3** [complete](/business-validation/rues-complete-v3) for new integrations.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/rues/complete
```

- Query params: `nit`
