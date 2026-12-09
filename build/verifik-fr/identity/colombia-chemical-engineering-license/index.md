# Colombie — Licence d'ingénierie chimique (CPIQ)

> Consulte une licence d'ingénierie chimique au CPIQ par numéro de document ou de licence. Un nom seul est rejeté.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-chemical-engineering-license/

La consultation de **licence CPIQ** lit le Consejo Profesional de Ingeniería Química. Envoyez `documentNumber` ou `licenseNumber`. Le module ne cherche pas par nom : `fullName` seul répond HTTP 409 avec `MissingParameter` et le message `Either documentNumber or licenseNumber must be provided`. Un résultat contient la licence, la résolution, le statut et les sanctions.

## Ce que l'appel renvoie

- `licenseNumber` et `resolutionNumber`
- `status` et `isActive`
- `sanctionType` et `hasSanctions`

## Cas d'usage

- Vérifiez un ingénieur chimiste par cédula ou licence CPIQ.
- Rejetez les recherches par nom seul avant le conseil.
- Lisez les dates de sanction lorsque le conseil les publie.

---

## Référence de l'API

### Endpoint

```http
GET https://api.verifik.co/v2/co/cpiq
```

Une correspondance contient `fullName`, `licenseNumber`, `resolutionNumber`, `status`, `sanctionType`, `isRegistered` et `hasSanctions`. Sans ligne au CPIQ, c'est un 404 `NotFound`.

### Headers

| Nom | Valeur | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Format de la requête |
| Accept | `application/json` | Format de la réponse |
| Authorization | `Bearer <votre_token>` | JWT client |

### Parameters

| Nom | Type | Requis | Exemple | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Conditionnel** | `79876543` | Numéro d'identité. Obligatoire si `licenseNumber` est omis. Une requête avec seulement `fullName` répond 409. |
| `licenseNumber` | string | **Conditionnel** | `PQ-10293` | Numéro de matricule professionnelle du CPIQ. Obligatoire si `documentNumber` est omis. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/cpiq",
  params: {
    documentNumber: "79876543",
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

url = "https://api.verifik.co/v2/co/cpiq"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "79876543",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/cpiq?documentNumber=79876543" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "79876543",
    "fullName": "LUIS GOMEZ",
    "licenseNumber": "PQ-10293",
    "profession": "INGENIERIA QUIMICA",
    "status": "VIGENTE",
    "isRegistered": true,
    "hasSanctions": false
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
  "message": "Either documentNumber or licenseNumber must be provided"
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

- `fullName` n'est pas une clé de recherche sur cette route. Le nom seul répond 409.
- Envoyez `documentNumber` ou `licenseNumber`.
- Une ligne absente au CPIQ est un HTTP 404.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "79876543"` | 200 avec licence et champs de sanction. |
| Valeur obligatoire absente | `fullName: "LUIS GOMEZ"` only | 409 parce qu'un nom seul n'est pas accepté. |
| Valeur inconnue | `documentNumber: "000000000"` | 404 NotFound si le CPIQ n'a pas de ligne. |

401 when the bearer token is missing or rejected.
