# Équateur — Véhicule par plaque (v3)

> Lit un véhicule équatorien par plaque sur GET /v3/ec/vehiculo/placa, avec identification, revision et technicalSheet.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/ecuador/vehicle-by-plate-v3/

La consultation **véhicule v3 d'Équateur** est `GET /v3/ec/vehiculo/placa`. `plate` est obligatoire. Le corps contient les champs d'identification (`vin`, `brand`, `model`, `year`, `color` et données de plaque), un objet `revision` avec les dates d'inspection et un `technicalSheet` avec moteur, performances et dimensions.

## Ce que l'appel renvoie

- Identification : `vin`, `brand`, `model`, `year`, `color`
- `revision` avec inspections
- `technicalSheet.engine`, `performance` et `dimensions`

## Cas d'usage

- Confirmez un véhicule avant l'assurance.
- Lisez la dernière année d'inspection.
- Conservez le VIN avec la plaque.

---

## Référence de l'API

### Endpoint

```http
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

Attendez `plate`, les champs d'identification, `revision` et `technicalSheet`. Une plaque inconnue est un 404 `NotFound`.

### Headers

| Nom | Valeur | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Format de la requête |
| Accept | `application/json` | Format de la réponse |
| Authorization | `Bearer <votre_token>` | JWT client |

### Parameters

| Nom | Type | Requis | Exemple | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | string | **Oui** | `ABC1234` | Plaque équatorienne. Obligatoire. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v3/ec/vehiculo/placa",
  params: {
    plate: "ABC1234",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v3/ec/vehiculo/placa"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "plate": "ABC1234",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v3/ec/vehiculo/placa?plate=ABC1234" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "plate": "ABC1234",
    "vin": "9BWZZZ377VT004251",
    "brand": "CHEVROLET",
    "model": "SAIL",
    "year": "2020",
    "color": "BLANCO",
    "revision": {
      "lastInspectionYear": "2024",
      "inspections": []
    },
    "technicalSheet": {
      "engine": {},
      "performance": {},
      "dimensions": {}
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Paramètre manquant)

```json
{
  "code": "MissingParameter",
  "message": "\"plate\" is required"
}
```

#### 404 (Introuvable)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Non autorisé)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source indisponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

---

### Notes

- Le chemin est en version 3 : `/v3/ec/vehiculo/placa`.
- `plate` est le seul paramètre obligatoire.
- Une plaque inconnue est un 404 `NotFound`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `plate: "ABC1234"` | 200 avec identification, revision et technicalSheet. |
| Valeur obligatoire absente | Omit `plate` | 409 MissingParameter. |
| Valeur inconnue | `plate: "ZZZ0000"` | 404 NotFound si la plaque est inconnue. |

401 when the bearer token is missing or rejected.
