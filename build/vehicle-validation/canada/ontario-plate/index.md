# 🇨🇦 Canada - Ontario Plate Expiry

> Ontario licence plate sticker expiry check via GET /v2/ca/ontario/plate with plate and permitNumber.
> Canonical docs: https://docs.verifik.co/vehicle-validation/canada/ontario-plate/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/ontario/plate`

Send a GET request with plate and permitNumber query parameters.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Ontario passenger plate in ABCD123 format (4 letters + 3 digits, entered without spaces). Example: `BKTR456`. |
| `permitNumber` | `string` | Yes | — | Vehicle permit number from the Ontario registration document (8 characters). Example: `N9166001`. |

### Example Query

```json
{
  "plate": "BKTR456",
  "permitNumber": "N9166001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "expired": false,
    "expiryDate": "2027-01-24T04:41:22.932Z",
    "permitNumber": "N9166001",
    "plateNumber": "BKTR456",
    "success": true
  },
  "signature": {
    "dateTime": "July 7, 2026 11:31 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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
  "message": "missing plate\n"
}
```

Check Ontario licence plate sticker expiry using the **plate number** and **vehicle permit number** (green card / vehicle registration document issued by Ontario).

Typical response fields: `expired`, `plateNumber`, `permitNumber`, `expiryDate`, and `success`. The `expired` flag is `true` when `expiryDate` is before the current time.

Use this service to quickly confirm plate sticker validity against the Ontario government registry. Ideal for fleet onboarding, compliance checks, and vehicle verification.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/plate
```

- Query params: `plate`, `permitNumber`
