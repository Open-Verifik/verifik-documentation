# Colombie — PEP missions à l'étranger

> Filtrez les agents des missions et consulats de Colombie à l'étranger.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/colombia-pep-foreign-missions/

Filtrez les agents des missions et consulats de Colombie à l'étranger.

## Ce que l'appel renvoie

- `isPEP`
- `isForeignMissionOfficial`
- `fullName` et `documentNumber`
- `matches` vide en cas d'absence nette

## Cas d'usage

- Filtrez un annuaire PEP de Colombie avant l'entrée en relation.
- Conservez une personne non listée comme HTTP 200.
- Cherchez par nom ou par numéro.

---

## Référence de l'API

### Endpoint

```http
GET https://api.verifik.co/v2/co/pep/misiones-exterior
```

Une correspondance met `isPEP` à true et `isForeignMissionOfficial` à true. Une personne simplement absente de cet annuaire est un HTTP 200 avec `isPEP` à false et `matches` vide. Ce n'est pas un 404.

### Headers

| Nom | Valeur | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Format de la requête |
| Accept | `application/json` | Format de la réponse |
| Authorization | `Bearer <votre_token>` | JWT client |

### Parameters

| Nom | Type | Requis | Exemple | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | string | **Conditionnel** | `MARIA LOPEZ` | Nom. Il suffit seul. `partyName`, `entityName` ou `country` sont aussi acceptés quand l'annuaire les a. |
| `documentNumber` | string | **Conditionnel** | `80123456` | Identifiant de 4 à 30 caractères. |
| `documentType` | string | Non | `CC` | Facultatif : `CC`, `NIT`, `CE`, `PAS`, `TI`, `CD`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/pep/misiones-exterior",
  params: {
    fullName: "MARIA LOPEZ",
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

url = "https://api.verifik.co/v2/co/pep/misiones-exterior"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "fullName": "MARIA LOPEZ",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/pep/misiones-exterior?fullName=MARIA%20LOPEZ" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "fullName": "MARIA LOPEZ",
    "documentNumber": "80123456",
    "isPEP": true,
    "isForeignMissionOfficial": true,
    "matches": [
      {
        "fullName": "MARIA LOPEZ"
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
  "code": "MissingParameter",
  "message": "At least one search parameter (documentNumber, fullName, partyName, entityName, or country) must be provided."
}
```

#### 200 (Sans correspondance)

```json
{
  "data": {
    "fullName": "CLEAN NAME",
    "isPEP": false,
    "isForeignMissionOfficial": false,
    "matches": []
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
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

- Une absence nette est un HTTP 200 avec `isPEP` à false.
- Envoyez au moins une valeur de recherche.
- Ne mappez pas ce 200 sur un 404.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `fullName: "MARIA LOPEZ"` | 200 avec isPEP à true si ça correspond. |
| Valeur obligatoire absente | Omit every search value | 409 si aucune valeur n'est envoyée. |
| Valeur inconnue | `fullName: "CLEAN NAME"` | 200 avec isPEP à false. L'absence nette n'est pas un 404. |

401 when the bearer token is missing or rejected.
