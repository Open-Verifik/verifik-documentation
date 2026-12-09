# Costa Rica — Infractions routières

> Lit les amendes COSEVI par une plaque du Costa Rica de 3 à 6 caractères.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/costa-rica/traffic-infractions/

La consultation des **infractions routières du Costa Rica** lit les amendes COSEVI d'une plaque. `plate` est obligatoire et doit compter 3 à 6 caractères. Un échec de validation répond HTTP 409 avec le code `409:invalid_params`, pas `MissingParameter`. Une plaque sans amende est un 404 `NotFound`.

## Ce que l'appel renvoie

- `plate` et `totalRecords`
- `infractions[]` avec statut et montants

## Cas d'usage

- Contrôlez les amendes avant d'immatriculer un véhicule.
- Rejetez une plaque qui n'a pas 3 à 6 caractères.
- Lisez le montant total de chaque amende.

---

## Référence de l'API

### Endpoint

```http
GET https://api.verifik.co/v2/cr/traffic-infractions
```

Une correspondance contient `plate`, `totalRecords` et `infractions` avec série, numéro, date, statut, autorité et montants.

### Headers

| Nom | Valeur | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Format de la requête |
| Accept | `application/json` | Format de la réponse |
| Authorization | `Bearer <votre_token>` | JWT client |

### Parameters

| Nom | Type | Requis | Exemple | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | string | **Oui** | `123456` | Plaque, 3 à 6 caractères, sans espaces. Une plaque absente ou de mauvaise longueur répond avec le code `409:invalid_params`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/cr/traffic-infractions",
  params: {
    plate: "123456",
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

url = "https://api.verifik.co/v2/cr/traffic-infractions"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "plate": "123456",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/cr/traffic-infractions?plate=123456" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "plate": "123456",
    "totalRecords": "1",
    "infractions": [
      {
        "series": "1996",
        "number": "12052",
        "plate": "123456",
        "status": "CANCELADA",
        "totalAmount": "2000.00"
      }
    ]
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
  "code": "409:invalid_params",
  "message": "\"plate\" length must be at least 3 characters long"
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

- `plate` doit compter 3 à 6 caractères.
- Les plaques invalides répondent avec le code `409:invalid_params`.
- Aucune amende pour cette plaque est un 404 `NotFound`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `plate: "123456"` | 200 avec infractions. |
| Valeur obligatoire absente | Omit `plate` | 409 avec le code `409:invalid_params`. |
| Valeur inconnue | `plate: "ABC"` | 404 NotFound si COSEVI n'a pas d'amende. |

401 when the bearer token is missing or rejected.
