# Colombie — Sanctions du secteur solidaire

> Lit les sanctions Supersolidaria d'une coopérative ou d'une personne. Une absence nette est un HTTP 200 avec isSanctioned à false.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/colombia-solidarity-sanctions/

La consultation des **sanctions solidaires** lit le bulletin des sanctionnés de Supersolidaria. Envoyez un numéro ou un nom. `isSanctioned` vaut true seulement s'il y a une sanction. Une absence nette est un HTTP 200 avec `isSanctioned` à false, `sanctionsCount` 0 et le statut `SIN SANCIONES REGISTRADAS`. Cette route ne répond pas 404 pour cette absence.

## Ce que l'appel renvoie

- `isSanctioned` et `sanctionsCount`
- `status`
- `matches`

## Cas d'usage

- Filtrez une coopérative avant de la financer.
- Enregistrez un contrôle net comme 200.
- Cherchez par NIT ou par le nom sanctionné.

---

## Référence de l'API

### Endpoint

```http
GET https://api.verifik.co/v2/co/supersolidaria/sanciones
```

Une correspondance contient `sanctionsCount` et `matches`. Une absence nette est un HTTP 200 avec `isSanctioned` à false.

### Headers

| Nom | Valeur | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Format de la requête |
| Accept | `application/json` | Format de la réponse |
| Authorization | `Bearer <votre_token>` | JWT client |

### Parameters

| Nom | Type | Requis | Exemple | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Conditionnel** | `900123456` | NIT ou numéro. Alias `nit`. |
| `businessName` | string | **Conditionnel** | `EJEMPLO SAS` | Nom. Alias `companyName` et `fullName`. |
| `documentType` | string | Non | `NIT` | Facultatif : `NIT`, `CC`, `CE`, `PAS`, `TI`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/supersolidaria/sanciones",
  params: {
    documentNumber: "900555111",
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

url = "https://api.verifik.co/v2/co/supersolidaria/sanciones"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "900555111",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/supersolidaria/sanciones?documentNumber=900555111" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentNumber": "900555111",
    "businessName": "COOPERATIVA EJEMPLO",
    "isSanctioned": true,
    "status": "SANCIONADO",
    "sanctionsCount": 1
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
  "message": "Either documentNumber/nit or businessName/fullName must be provided."
}
```

#### 200 (Sans correspondance)

```json
{
  "data": {
    "documentNumber": "800000111",
    "isSanctioned": false,
    "status": "SIN SANCIONES REGISTRADAS",
    "sanctionsCount": 0,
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

- Une absence nette est un HTTP 200 avec `isSanctioned` à false.
- Envoyez au moins une valeur de recherche.
- Ne mappez pas ce 200 sur un 404.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "900555111"` | 200 avec isSanctioned à true si ça correspond. |
| Valeur obligatoire absente | Omit number and name | 409 si aucune valeur n'est envoyée. |
| Valeur inconnue | `documentNumber: "800000111"` | 200 avec isSanctioned à false. L'absence nette n'est pas un 404. |

401 when the bearer token is missing or rejected.
