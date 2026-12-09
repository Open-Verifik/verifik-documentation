# Colombie — Licence d'ingénierie électrique et mécanique

> Vérifie la matricule professionnelle des ingénieries électrique, mécanique et connexes en Colombie par cédula, numéro de licence ou nom.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-electrical-mechanical-license/

La consultation de **licence d'ingénierie électrique et mécanique** lit le Consejo Profesional Nacional de Ingenierías Eléctrica, Mecánica y Profesiones Afines. Envoyez `documentNumber`, `licenseNumber` ou `fullName`. La réponse contient la licence, la spécialité, le statut et les sanctions signalées.

## Ce que l'appel renvoie

- `licenseNumber` et `specialty`
- `status`, par exemple VIGENTE
- `isRegistered` et `hasSanctions`
- `registrations` si la personne a plusieurs lignes

## Cas d'usage

- Confirmez un ingénieur électrique ou mécanique avant un chantier.
- Lisez les sanctions disciplinaires à côté de la licence.
- Rapprochez le nom du contrat de la ligne du conseil.

---

## Référence de l'API

### Endpoint

```http
GET https://api.verifik.co/v2/co/consejo-profesional
```

Une correspondance contient `fullName`, `licenseNumber`, `specialty`, `status`, `isRegistered` et `hasSanctions`. Sans ligne au conseil, l'API répond 404 `NotFound`.

### Headers

| Nom | Valeur | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Format de la requête |
| Accept | `application/json` | Format de la réponse |
| Authorization | `Bearer <votre_token>` | JWT client |

### Parameters

| Nom | Type | Requis | Exemple | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Conditionnel** | `80123456` | Numéro d'identité colombien, 5 à 15 caractères. `documentType` peut valoir `CC`, `CE`, `TI`, `PEP` ou `PPT`. |
| `licenseNumber` | string | **Conditionnel** | `AN205-27910` | Matricule professionnelle, par exemple AN205-27910. Elle suffit seule. |
| `fullName` | string | **Conditionnel** | `ANA PEREZ` | Nom ou noms de l'ingénieur, 3 à 160 caractères. Il suffit seul. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/consejo-profesional",
  params: {
    documentNumber: "80123456",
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

url = "https://api.verifik.co/v2/co/consejo-profesional"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "80123456",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/consejo-profesional?documentNumber=80123456" \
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
    "documentNumber": "80123456",
    "fullName": "ANA MARIA PEREZ",
    "licenseNumber": "AN205-27910",
    "specialty": "INGENIERIA ELECTRICA",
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
  "message": "At least one of documentNumber, licenseNumber, or fullName must be provided."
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

- Envoyez au moins l'un de `documentNumber`, `licenseNumber` ou `fullName`.
- Une ligne absente au conseil est un HTTP 404, pas un 200 vide.
- `documentType` est facultatif.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "80123456"` | 200 avec licence, spécialité et indicateur de sanction. |
| Valeur obligatoire absente | Omit every search value | 409 MissingParameter. |
| Valeur inconnue | `documentNumber: "000000000"` | 404 NotFound si le conseil n'a pas de ligne. |

401 when the bearer token is missing or rejected.
