# Bogotá — Taxe véhicule

> Consultez les obligations fiscales d’un véhicule immatriculé à Bogotá (Colombie) via document et plaque.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/bogota-taxes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/tax`

Donne les obligations fiscales d’un véhicule immatriculé à Bogotá. Indiquez le type et le numéro du document du propriétaire (documentType, documentNumber) et la plaque (plate) en paramètres de requête. La réponse inclut le détail du véhicule et le statut des obligations par exercice.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque d’immatriculation, sans espaces ni points. Example: `ABC123`. |
| `documentNumber` | `string` | Yes | — | Numéro de document, sans espaces ni points. Example: `123456789`. |
| `documentType` | `string` | Yes | — | Type de document autorisé : CC ou NIT. |

### Example Query

```json
{
  "plate": "ABC123",
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "details": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "obligation": {
      "vehicle": [
        {
          "brand": "MAZDA",
          "form": "2020003010100010240",
          "linea": "050365",
          "model": "2021",
          "obligation": "1.080.000",
          "obligationStatus": "Moroso",
          "plate": "ABC123",
          "reference": "0000020034588543",
          "taxableYear": "2020",
          "totalToPay": "1.080.000"
        }
      ]
    },
    "plate": "ABC123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 3:59 PM"
  },
  "id": "5P20N"
}
```

#### 400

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

- **`CC`** = carte d’identité colombienne ; **`NIT`** = numéro d’identification fiscale (entreprise ou particulier assujetti).
- Si **`obligationStatus`** vaut **Moroso**, des impôts restent dus.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/tax
```

- Paramètres de requête : `plate`, `documentNumber`, `documentType`
