# 🇺🇸 United States - Vehicle by VIN

> US vehicle validation by 17-character VIN (NHTSA decode)
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/united-states/vehicle-by-vin/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle-by-vin`

Decode a U.S. vehicle by VIN using the vin query parameter (exactly 17 characters).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Yes | — | 17-character VIN (letters and digits, no spaces). Example: `1G3AK47A7CM535209`. |

### Example Query

```json
{
  "vin": "1G3AK47A7CM535209"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "make": "OLDSMOBILE",
    "model": "Cutlass",
    "modelYear": "1982",
    "vehicleType": "PASSENGER CAR",
    "vin": "1G3AK47A7CM535209"
  },
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "KFOFL"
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
  "message": "Validation error message for VIN."
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

This service decodes a **17-character vehicle identification number (VIN)** for a U.S. market vehicle and returns structured vehicle attributes (make, model, model year, engine, body class, and related fields) sourced from NHTSA VPIC-style data.

## Features

- **VIN decode**: 17-character VIN validation and decode
- **NHTSA-aligned data**: Structured technical and descriptive fields when available
- **Consistent with plate lookup**: Same normalized vehicle object shape as the U.S. plate endpoint where applicable

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/usa/vehicle-by-vin
```

- Query params: `vin`
