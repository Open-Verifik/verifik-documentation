# 🇨🇱 Chile - Public Transport Vehicle

> Query Chile public transport vehicle registration (RNT) by license plate: service type, capacity, brand/model, certificate dates, and operator status.
> Canonical docs: https://docs.verifik.co/vehicle-validation/chile/transport-vehicle/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/transport-vehicle`

Query by license plate (plate, no spaces or dots). Typical fields include brand, model, serviceType, vehicleStatus, capacity, region, serviceFolio, serviceResponsibleName, serviceExpiryDate, and plate—use for fleet compliance, operator onboarding, and transport due diligence.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Current format BB-CC-12 (send as BBCC12, four letters + two digits). |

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
    "plate": "BBCC12",
    "brand": "MERCEDES BENZ",
    "model": "O500 RS",
    "serviceType": "TRANSPORTE URBANO DE PASAJEROS",
    "vehicleStatus": "VIGENTE",
    "capacity": "45",
    "region": "METROPOLITANA DE SANTIAGO",
    "serviceFolio": "RNT-CL-100001",
    "serviceResponsibleName": "TRANSPORTES DEMO SPA",
    "serviceStatus": "HABILITADO",
    "serviceExpiryDate": "31/12/2026"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "\"plate\" is required"
}
```

Chilean public transport vehicle validation service provides verification capabilities for vehicles registered in the **RNT** (*Registro Nacional de Transporte*) registry. This service allows you to retrieve operator, service, and vehicle details for buses and other public transport plates.

## Public Transport Vehicle Lookup

### Notes

- **Sandbox mode:** plates **`BBCC12`**–**`BBCC21`** return fixed fixtures; **`ERR404`** returns **404**.
- For general Chile **private vehicle** lookup, see [🇨🇱 Chile - Vehicle Information](/vehicle-validation/chile).
- Registry **availability** is environment-dependent; outages may return **5xx** errors.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

- Query params: `plate`
