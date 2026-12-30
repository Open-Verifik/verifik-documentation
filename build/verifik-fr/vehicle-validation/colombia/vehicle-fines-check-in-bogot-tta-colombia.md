# Bogotá — Consultation des amendes véhicule

> Service des amendes véhicule à Bogotá par plaque.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/vehicle-fines-check-in-bogot-tta-colombia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/fines`

Ce service permet de consulter les amendes associées à un véhicule à Bogotá (Colombie) par numéro de plaque. La réponse inclut le type d'amende, le statut, le numéro, les dates et les détails de paiement.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque à consulter, sans espaces ni points. Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "fines": [
      {
        "type": "Comparendo - comparendera",
        "status": "vigente",
        "number": "11001000000035429360",
        "plate": "ABC123",
        "impositionDate": "14/11/2022",
        "notificationDate": "14/11/2022",
        "balance": "468500",
        "discountValue": "0",
        "pendingBalance": "549500",
        "interest": "81000",
        "total": "549500",
        "totalCollections": "0",
        "impositionMedium": "Control en vía apoyado en dispositivos móviles",
        "courseAttendanceMessage": null,
        "installmentNumber": "0",
        "installmentStatus": null,
        "installmentCount": "0",
        "documentType": "C",
        "documentNumber": "123456789",
        "name": "MATEO VERIFIK",
        "moratoryInterest": "0"
      }
    ],
    "plate": "ABC123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 4:03 PM"
  },
  "id": "Y5GS6"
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

### Remarques

- Le statut « vigente » indique que l'amende est active et doit être payée.
- Le champ `total` inclut le montant initial plus les intérêts accumulés.
- Utilisez le champ `number` pour référencer une amende lors du paiement ou d'un recours.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/fines
```

- Paramètres de requête : `plate`
