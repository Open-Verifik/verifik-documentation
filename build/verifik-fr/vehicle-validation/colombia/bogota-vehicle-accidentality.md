# Bogotá — Historique d’accidents

> Antécédents d’accidents pour un véhicule immatriculé à Bogotá (Colombie), par plaque.

> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/bogota-vehicle-accidentality/
### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/accidentality
```

Retourne l’historique d’accidents d’un véhicule immatriculé à Bogotá. Passez la **plaque** en paramètre **`plate`**. La réponse contient un tableau `accident` (dates, numéro de formulaire `form`, gravité `seriousness`).

### En-têtes (Headers)

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Requis | Description |
| --- | --- | --- | --- |
| `plate` | string | **Oui** | Plaque d’immatriculation, sans espaces ni points. |

### Requête (Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/bogota/vehicle/accidentality", {
  params: { plate: "ABC123" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/bogota/vehicle/accidentality"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC123"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse (Response)

#### 200

```json
{
  "data": {
    "accident": [
      {
        "date": "VIERNES, 20 FEBRERO 2015 00:00",
        "form": "A1689",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "LUNES, 10 FEBRERO 2014 00:00",
        "form": "A1428611",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "SÁBADO, 9 MARZO 2013 00:00",
        "form": "A1247163",
        "seriousness": "SOLO DAÑOS"
      }
    ],
    "plate": "TSP331"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "July 3, 2024 3:58 PM"},
  "id": "3C9YY"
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

- **SOLO DAÑOS** signifie dommages matériels uniquement (pas de blessés).
- Le champ **`form`** est la référence du rapport d’accident officiel.
- Les dates peuvent être renvoyées en espagnol (jour de la semaine inclus).
