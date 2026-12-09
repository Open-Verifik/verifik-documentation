# Peru - SETARE Arequipa Taxi Permit

> Validate whether a vehicle holds an active SETARE taxi operating permit in Arequipa, Peru via GET /v2/pe/vehiculo/setare-arequipa. Returns permit number, type, operating company, issue/expiration dates, and status.
> Canonical docs: https://docs.verifik.co/vehicle-validation/peru/setare-arequipa/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/setare-arequipa`

Validate whether a vehicle holds a registered SETARE taxi operating permit in Arequipa, Peru based on its license plate. Returns normalized active status (hasActivePermit), the most recent permit record (latestPermit), and the full list of permit entries (permits) retrieved from official municipal records.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Vehicle license plate to query (6 alphanumeric characters, e.g. V3D236). |

### Example Query

```json
{
  "plate": "V3D236"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "hasActivePermit": true,
    "latestPermit": {
      "permitNumber": "24581",
      "manufactureYear": "2021",
      "plate": "ABC10001",
      "permitType": "Definitivo",
      "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
      "issueDate": "2024-03-15",
      "expirationDate": "2029-03-15",
      "status": "Vigente"
    },
    "permits": [
      {
        "permitNumber": "24581",
        "manufactureYear": "2021",
        "plate": "ABC10001",
        "permitType": "Definitivo",
        "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
        "issueDate": "2024-03-15",
        "expirationDate": "2029-03-15",
        "status": "Vigente"
      }
    ],
    "plate": "ABC10001"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

### Notes

- Query **`plate`** without spaces or hyphens (6 alphanumeric characters).
- `hasActivePermit` is `true` when at least one returned permit has an active status (`Vigente`, `Activo`, or `Habilitado`).
- In **sandbox mode**, `ABC10001` returns an active `Definitivo` (`Vigente`) permit fixture and `ABC10002` returns an expired `Transitorio` (`Vencido`) permit fixture.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/setare-arequipa
```

- Query params: `plate`
