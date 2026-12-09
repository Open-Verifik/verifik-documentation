# Pérou — Informations véhicule (v3)

> Consultez les détails et dimensions techniques d'un véhicule péruvien par plaque via GET /v3/pe/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/peru/vehicle-v3/

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

Le service v3 d'informations véhicule du Pérou retourne les données officielles d'immatriculation par **`plate`** ainsi que la fiche technique `technicalSheet` (`engine`, `performance` et `dimensions` : longueur, largeur, hauteur, empattement, poids à vide, réservoir, portes et places) lorsqu'elle est disponible.

### En-têtes (Headers)

| Nom           | Valeur             |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom     | Type   | Requis  | Description                                                 | Exemple  |
| ------- | ------ | ------- | ----------------------------------------------------------- | -------- |
| `plate` | string | **Oui** | Numéro de plaque à interroger, sans espaces ni points.      | `ABC123` |

### Requête (Request)

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/pe/vehiculo/placa', {
  params: { plate: 'ABC123' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <votre_token>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <votre_token>"}
conn.request("GET", "/v3/pe/vehiculo/placa?plate=ABC123", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### Réponse (Response)

#### 200

```json
{
  "data": {
    "brand": "TOYOTA",
    "chasisSerial": "CH000001",
    "color": "PLATA METALICO",
    "engineSerial": "EN000001",
    "model": "COROLLA XLI",
    "office": "LIMA",
    "owners": ["SANDBOX OWNER"],
    "plate": "ABC10001",
    "serial": "CH000001",
    "status": "EN CIRCULACION",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.5L",
        "fuel": "GASOLINA",
        "powerHp": "105"
      },
      "performance": {
        "cityConsumption": "12 km/L",
        "highwayConsumption": "15 km/L"
      },
      "dimensions": {
        "length": "4630 mm",
        "width": "1780 mm",
        "height": "1435 mm",
        "wheelbase": "2700 mm",
        "curbWeight": "1280 kg",
        "fuelTank": "50 l",
        "doors": "4",
        "occupants": "5"
      }
    },
    "vin": "CH000001",
    "year": "2022"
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

### Notes

- `technicalSheet` (dont `dimensions` : `length`, `width`, `height`, `wheelbase`, `curbWeight`, `fuelTank`, `doors`, `occupants`) peut être `null` ou partiel selon la disponibilité technique du modèle.
- En **mode sandbox**, les plaques `ABC10001`–`ABC10010` retournent des profils stables.
