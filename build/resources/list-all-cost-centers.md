# List Cost Centers

> List the cost centers on your account, with optional filters for active status, country, and page.
> Canonical docs: https://docs.verifik.co/resources/list-all-cost-centers/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers`

Returns the cost centers on your account. Results are ordered by country, then by name.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `active` | `boolean` | No | — | true returns active cost centers only. false returns inactive ones. Omit it to return both. |
| `country` | `string` | No | — | ISO-2 country code, such as ES. |
| `page` | `number` | No | — | Page number, starting at 1. |

### Example Query

```json
{
  "active": true,
  "country": "ES",
  "page": 1,
  "limit": 50
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": [
    {
      "_id": "6acfbdda92451bac5d0a7ebe",
      "client": "69c2b824295cd7d276e478ad",
      "name": "Spain operations",
      "code": "SPAIN-OPS",
      "country": "ES",
      "active": true,
      "createdAt": "2026-10-14T17:37:30.469Z",
      "updatedAt": "2026-10-14T17:37:30.469Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1,
  "limit": 50
}
```

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers
```

- Query params: `active`, `country`, `page`
