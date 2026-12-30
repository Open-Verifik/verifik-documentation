# RUNT — Permis de conduire (Basic)

> Consultez le permis RUNT sur /v3/co/runt/conductor. primerApellido est obligatoire. Tarif Basic.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/runt-drivers-license-basic/

### Endpoint

**GET** `https://api.verifik.co/v3/co/runt/conductor`

Même consultation que Premium v2 (GET /v2/co/runt/conductor), au prix Basic du conducteur. primerApellido est obligatoire (2 caractères minimum) pour chaque type, y compris TI. Sans ce champ : 409 MissingParameter. Cet endpoint ne cherche pas le nom et n’ajoute pas le prix RUI.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | CC, TI, CE, PA, PPT. TI est la tarjeta de identidad. |
| `documentNumber` | `string` | No | — | Numéro sans espaces. Example: `123456789`. |
| `primerApellido` | `string` | No | — | Premier nom de famille (2 caractères minimum), y compris pour TI. Example: `GARCIA`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "primerApellido": "GARCIA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "TI",
    "documentNumber": "1002003001",
    "fullName": "ANA MARIA EJEMPLO FICTICIO",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "A2",
        "status": "ACTIVA",
        "dueDate": "01/06/2034",
        "expeditionDate": "01/06/2024"
      }
    ]
  },
  "signature": {
    "dateTime": "January 15, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v3/co/runt/conductor
```

- Paramètres de requête : `documentType`, `documentNumber`, `primerApellido`
