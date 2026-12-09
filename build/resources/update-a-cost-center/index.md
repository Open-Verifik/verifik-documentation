# Update a Cost Center

> Change the name, code, country, or active flag of a cost center.
> Canonical docs: https://docs.verifik.co/resources/update-a-cost-center/

### Endpoint

**PUT** `https://api.verifik.co/v2/cost-centers/{id}`

Updates one cost center. Send only the fields you want to change. Requests already stamped keep the cost center they had.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Display name, up to 120 characters. Example: `Spain operations`. |
| `code` | `string` | No | — | New header value. Letters, numbers, ., -, and _, up to 60 characters. Unique per account. |
| `country` | `string` | No | — | ISO-2 country code. |

### Example Path Parameters

```json
{
  "id": "6acfbdda92451bac5d0a7ebe"
}
```

### Example Request Body

```json
{
  "name": "Spain operations",
  "active": true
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
    "updatedAt": "2026-10-14T18:02:11.120Z"
  }
}
```

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
- Body params: `name`, `code`, `country`
