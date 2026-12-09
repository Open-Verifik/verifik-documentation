# 🇨🇱 Chile - Vehicle Information

> Verify a Chilean vehicle by license plate: technical data, fines flag, owner RUT when available—ideal for fleet, insurance, and asset checks.
> Canonical docs: https://docs.verifik.co/vehicle-validation/chile/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/vehicle`

Query by license plate (plate, no spaces or dots). Typical fields include make, model, year, VIN/chassis, engine, color, vehicle type, fines summary, and owner RUT when the provider exposes them—use for fleet onboarding, collateral checks, and claims workflows. This is not official permiso de circulación; a valid plate can still 404 if…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Current format BB-CC-12 (send as BBCC12, four letters + two digits, without spaces or points). |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "chasisNumber": "ME1KG0447E2066723",
    "color": "NEGRO",
    "engineNumber": "1ES3032465",
    "fines": "NO POSEE MULTAS",
    "manufacturer": "NO DISPONIBLE",
    "mark": "YAMAHA",
    "model": "FZ 16",
    "orderTheft": "NO DISPONIBLE",
    "origin": "NO DISPONIBLE",
    "owner": "",
    "plate": "BBCC12",
    "publicTrans": "NO DISPONIBLE",
    "revision": "NO DISPONIBLE",
    "rut": "26043542-6",
    "type": "MOTO",
    "typeTransPub": "NO DISPONIBLE",
    "year": "2014"
  },
  "signature": {
    "dateTime": "April 21, 2023 8:32 PM",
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
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Chilean vehicle validation service provides comprehensive verification capabilities for vehicle information. This service allows you to retrieve detailed information about vehicles registered in Chile.

Related Chile vehicle endpoints:

- **Vehicle Information (`v2/cl/vehicle`)**: commercial vehicle lookup (Reale / getapi). A **404** means the plate is not in that source—not an outage.
- **Vehicle Technical Review (`v3/cl/vehicle`)**: technical review status and inspection history. See [Chile - Vehicle Technical Review](/vehicle-validation/chile/vehicle-technical-review). Use this route for ficha técnica / revisión (`GET /v3/cl/vehicle`, not `/v2/cl/vehicle/v3`).
- **Vehicle SOAP (`v2/cl/vehicle-soap`)**: mandatory personal accident insurance certificate. See [Chile - Vehicle SOAP](/vehicle-validation/chile/vehicle-soap).

## Vehicle Information Lookup

## Features

### Vehicle Information Lookup

- **Vehicle Registration**: Verify vehicle registration in Chile
- **Technical Specifications**: Get chassis number, engine number, manufacturer, model
- **Vehicle Details**: Access year, color, and type information
- **Owner Information**: Retrieve vehicle owner RUT and details
- **Fine Status**: Check for outstanding fines associated with the vehicle
- **Theft Status**: Verify if vehicle has theft orders
- **Public Transport**: Check public transport classification

### General Features

- **Multiple Programming Languages**: Support for JavaScript, Python, PHP, and Swift
- **Real-time Data**: Access current and up-to-date information
- **Comprehensive Error Handling**: Detailed error responses for various scenarios
- **Structured Responses**: Well-formatted JSON responses with signature verification
- **Commercial provider lookup**: Returns data when Reale / getapi has the plate; missing plates are 404, not an outage

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle
```

- Query params: `plate`
