# Spain

> Query Spanish vehicle registration data by license plate (matrícula) via Verifik.
> Canonical docs: https://docs.verifik.co/vehicle-validation/spain/

### Endpoint

**GET** `https://api.verifik.co/v2/es/vehicle`

Returns vehicle information for a Spanish registration plate, including fields such as make, model, year, and vehicle type when a match exists.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | License plate to query (no spaces). Example: `5684CCD`. |

### Example Query

```json
{
  "plate": "5684CCD"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "5684CCD",
    "brand": "MAKE",
    "model": "MODEL",
    "year": "2020",
    "vehicleType": "SEDAN"
  },
  "signature": {
    "dateTime": "April 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "VHCL1"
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
  "message": "plate format invalid."
}
```

## Use cases

- **Insurance & underwriting**: confirm vehicle attributes from plate
- **Marketplaces & logistics**: validate fleet or listed vehicles
- **Compliance**: support checks tied to registered vehicles in Spain

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/es/vehicle
```

- Query params: `plate`
