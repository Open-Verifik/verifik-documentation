# RUNT - Vehicle owners by plate

> Retrieve a Colombian vehicle and its ownership records using only the license plate.
> Canonical docs: https://docs.verifik.co/vehicle-validation/colombia/runt-vehicle-owners/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/propietarios`

The response includes plate, brand, line, model, and an owners array with owner identity, ownership period, financing, pledge, and registry details when available. GET /v2/co/runt/vehiculo/owners is a legacy alias of the same handler; new integrations should use propietarios.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Colombian license plate containing 5–9 alphanumeric characters. Example: `CRL299`. |

### Example Query

```json
{
  "plate": "CRL299"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "CRL299",
    "brand": "CHEVROLET",
    "line": "CRUZE",
    "model": "2012",
    "owners": [
      {
        "documentIssueDate": null,
        "documentNumber": "********",
        "documentType": "CC",
        "entity": "ENTIDAD FINANCIERA",
        "financingTime": 42.03,
        "financingType": "Prenda",
        "firstName": "OWNER",
        "fullName": "OWNER EXAMPLE",
        "lastName": "EXAMPLE",
        "ownerId": 10000001,
        "ownershipDuration": {
          "days": 23,
          "months": 6,
          "years": 8
        },
        "ownershipEndDate": "2020-02-13T05:00:00.000+0000",
        "ownershipStartDate": "2011-07-21T05:00:00.000+0000",
        "pledge": "Prenda levantada",
        "registraduriaStatus": null,
        "vehicleRegistryNumber": "15514772"
      }
    ]
  },
  "signature": {
    "dateTime": "September 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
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
  "message": "missing plate"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

Retrieve a Colombian vehicle's basic details and ownership records using only its license plate. This service is useful for ownership verification, onboarding, and vehicle due diligence.

### Notes

- The AppFeature code is **`colombia_api_runt_owners`**.
- Use **`CRL299`** in the sandbox.
- Owner properties may be `null` when a value is unavailable; `owners` may contain multiple historical records.
- **`GET /v2/co/runt/vehiculo/owners`** is a legacy alias of the same endpoint; it does not change the result or the charge.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/propietarios
```

- Query params: `plate`
