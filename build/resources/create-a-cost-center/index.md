# Create a Cost Center

> Create a cost center with a display name, a unique code, and an ISO-2 country.
> Canonical docs: https://docs.verifik.co/resources/create-a-cost-center/

### Endpoint

**POST** `https://api.verifik.co/v2/cost-centers`

Creates a cost center on your account. Managing cost centers does not spend credits.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Display name, up to 120 characters. Example: `Spain operations`. |
| `code` | `string` | Yes | — | Value you will send in x-cost-center. Letters, numbers, ., -, and _, up to 60 characters. Unique per account. Example: `SPAIN-OPS`. |
| `country` | `string` | Yes | — | ISO-2 country code, such as ES. |

### Example Request Body

```json
{
  "name": "Spain operations",
  "code": "SPAIN-OPS",
  "country": "ES"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "Spain operations",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/cost-centers
```

- Body params: `name`, `code`, `country`
