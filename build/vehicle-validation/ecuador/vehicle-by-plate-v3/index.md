# Ecuador — Vehicle by plate (v3)

> Read an Ecuadorian vehicle by plate on GET /v3/ec/vehiculo/placa, including identification, revision, and technicalSheet.
> Canonical docs: https://docs.verifik.co/vehicle-validation/ecuador/vehicle-by-plate-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/ec/vehiculo/placa`

Expect plate, identification fields, revision, and technicalSheet. An unknown plate is 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Ecuadorian license plate. Required. Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "plate": "ABC1234",
    "vin": "9BWZZZ377VT004251",
    "brand": "CHEVROLET",
    "model": "SAIL",
    "year": "2020",
    "color": "BLANCO",
    "revision": {
      "lastInspectionYear": "2024",
      "inspections": []
    },
    "technicalSheet": {
      "engine": {},
      "performance": {},
      "dimensions": {}
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing parameter)

```json
{
  "code": "MissingParameter",
  "message": "\"plate\" is required"
}
```

#### 404 (Not found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Unauthorized)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source unavailable)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

The **Ecuador vehicle v3** lookup is `GET /v3/ec/vehiculo/placa`. `plate` is required. The body includes identification fields (`vin`, `brand`, `model`, `year`, `color`, and related plate data), a `revision` object with inspection dates, and a `technicalSheet` with engine, performance, and dimensions.

## What the call returns

- Identification: `vin`, `brand`, `model`, `year`, `color`
- `revision` with inspections
- `technicalSheet.engine`, `performance`, and `dimensions`

## Use cases

- Confirm a vehicle before insurance.
- Read the last inspection year.
- Store the VIN with the plate.

---

## API Reference

### Notes

- The path is version 3: `/v3/ec/vehiculo/placa`.
- `plate` is the only required query parameter.
- An unknown plate is 404 `NotFound`.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `plate: "ABC1234"` | 200 with identification, revision, and technicalSheet. |
| Missing required value | Omit `plate` | 409 MissingParameter. |
| Unknown value | `plate: "ZZZ0000"` | 404 NotFound when the plate is unknown. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

- Query params: `plate`
