# Buenos Aires — Contrôle technique

> Consultez l'historique de contrôle technique à Buenos Aires par plaque argentine.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/argentina/buenos-aires-technical-inspection/

### Point d'accès

```
GET https://api.verifik.co/v2/ar/buenos-aires/technical-inspection
```

Utilisez ce point d'accès pour consulter l'historique de contrôle technique à Buenos Aires par plaque. La réponse renvoie des enregistrements avec identifiants de vérification, dates de vérification et d'expiration, type de résultat, numéro de vignette, commentaires, marque et modèle du véhicule, et nom du centre de contrôle.

### En-têtes

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom | Type | Requis | Description |
| ---- | ---- | -------- | ----------- |
| `plate` | string | **Yes** | Format Mercosur `AA-123-BB` (envoyez `AA123BB`, sans espaces ni ponctuation). |

### Requête

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/ar/buenos-aires/technical-inspection', {
  params: { plate: 'AA123BB' },
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

console.log(data);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/ar/buenos-aires/technical-inspection"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "AA123BB"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Réponse

#### 200

```json
{
  "data": {
    "plate": "AA123BB",
    "totalRecords": "1",
    "inspections": [
      {
        "verificationId": "10000001",
        "verificationDate": "2026-01-15 10:30:00",
        "resultTypeId": "2",
        "comments": "Observada",
        "stickerNumber": "OB-10000001",
        "expirationDate": "2027-01-15",
        "isReverification": false,
        "brand": "TOYOTA",
        "model": "COROLLA",
        "plantName": "Planta VTV Buenos Aires"
      }
    ]
  },
  "signature": {
    "dateTime": "July 1, 2026 10:00 AM",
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

### Champs de réponse

| Champ | Type | Description |
| ----- | ---- | ----------- |
| `plate` | string | Plaque normalisée. |
| `totalRecords` | string | Nombre d'enregistrements de contrôle technique renvoyés. |
| `inspections` | object[] | Enregistrements de contrôle technique. |
| `inspections[].verificationId` | string \| null | Identifiant de vérification. |
| `inspections[].verificationDate` | string \| null | Date de vérification du contrôle. |
| `inspections[].resultTypeId` | string \| null | Identifiant du type de résultat renvoyé par la source. |
| `inspections[].stickerNumber` | string \| null | Numéro de vignette de contrôle. |
| `inspections[].expirationDate` | string \| null | Date d'expiration du contrôle. |
| `inspections[].brand` | string \| null | Marque du véhicule. |
| `inspections[].model` | string \| null | Modèle du véhicule. |
| `inspections[].plantName` | string \| null | Nom du centre de contrôle. |

### Remarques

- Ce point d'accès est limité aux contrôles techniques de Buenos Aires.
- Les champs de date sont normalisés lorsque la source renvoie une valeur jour/mois/année reconnaissable.
