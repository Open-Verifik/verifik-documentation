# 🇨🇦 Canada — Expiration plaque Ontario

> Vérification de l'expiration de la vignette de plaque Ontario via GET /v2/ca/ontario/plate avec plate et permitNumber.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/canada/ontario-plate/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/ontario/plate`

Envoyez une requête GET avec les paramètres de requête plate et permitNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque passager Ontario au format ABCD123 (4 lettres + 3 chiffres, sans espaces). Example: `BKTR456`. |
| `permitNumber` | `string` | Yes | — | Numéro de permis figurant sur le document d'immatriculation Ontario (8 caractères). Example: `N9166001`. |

### Example Query

```json
{
  "plate": "BKTR456",
  "permitNumber": "N9166001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "expired": false,
    "expiryDate": "2027-01-24T04:41:22.932Z",
    "permitNumber": "N9166001",
    "plateNumber": "BKTR456",
    "success": true
  },
  "signature": {
    "dateTime": "July 7, 2026 11:31 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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

Vérifiez l'expiration de la vignette de plaque Ontario à l'aide du **numéro de plaque** et du **numéro de permis du véhicule** (carte verte / document d'immatriculation délivré par l'Ontario).

Champs de réponse typiques : `expired`, `plateNumber`, `permitNumber`, `expiryDate` et `success`. Le drapeau `expired` vaut `true` lorsque `expiryDate` est antérieure à l'heure actuelle.

Utilisez ce service pour confirmer rapidement la validité de la vignette de plaque auprès du registre gouvernemental de l'Ontario. Idéal pour l'onboarding flotte, la conformité et les contrôles de véhicules.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/plate
```

- Paramètres de requête : `plate`, `permitNumber`
