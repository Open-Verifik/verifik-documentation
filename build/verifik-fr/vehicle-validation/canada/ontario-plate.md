# 🇨🇦 Canada — Expiration plaque Ontario

> Vérification de l'expiration de la vignette de plaque Ontario via GET /v2/ca/ontario/plate avec plate et permitNumber.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/canada/ontario-plate/

Vérifiez l'expiration de la vignette de plaque Ontario à l'aide du **numéro de plaque** et du **numéro de permis du véhicule** (carte verte / document d'immatriculation délivré par l'Ontario).

Champs de réponse typiques : `expired`, `plateNumber`, `permitNumber`, `expiryDate` et `success`. Le drapeau `expired` vaut `true` lorsque `expiryDate` est antérieure à l'heure actuelle.

Utilisez ce service pour confirmer rapidement la validité de la vignette de plaque auprès du registre gouvernemental de l'Ontario. Idéal pour l'onboarding flotte, la conformité et les contrôles de véhicules.

## Référence API

### Endpoint

```
https://api.verifik.co/v2/ca/ontario/plate
```

Envoyez une requête GET avec les paramètres de requête **`plate`** et **`permitNumber`**.

### En-têtes

| Nom            | Valeur              |
| -------------- | ------------------- |
| Accept         | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

| Nom | Type | Requis | Description | Exemple |
| --- | ---- | ------ | ----------- | ------- |
| `plate` | string | **Oui** | Plaque passager Ontario au format **ABCD123** (4 lettres + 3 chiffres, sans espaces). | `BKTR456` |
| `permitNumber` | string | **Oui** | Numéro de permis figurant sur le document d'immatriculation Ontario (8 caractères). | `N9166001` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ca/ontario/plate", {
  params: { plate: "BKTR456", permitNumber: "N9166001" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/ca/ontario/plate"
params = {"plate": "BKTR456", "permitNumber": "N9166001"}
headers = {"Accept": "application/json", "Authorization": "Bearer <token>"}
response = requests.get(url, params=params, headers=headers)
print(response.text)
```

### Réponse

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
