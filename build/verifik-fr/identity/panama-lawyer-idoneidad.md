# Panama — Idoneidad d'avocat

> Vérifiez le numéro d'idoneidad d'un avocat au Panama.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/panama-lawyer-idoneidad/

La consultation d'**idoneidad d'avocat** lit le certificat du barreau panaméen par numéro. Envoyez `idoneidad` ou l'alias `licenseNumber` sur 1 à 10 chiffres. `issueDate` facultatif utilise `DD-MM-YYYY`. Sans numéro, c'est un 409 `MissingParameter`.

## Ce que l'appel renvoie

- Numéro d'idoneidad et nom
- `status`

## Cas d'usage

- Confirmez un avocat avant une écriture.
- Rapprochez la date de délivrance si vous l'avez.
- Rejetez une idoneidad non numérique.

---

## Référence de l'API

### Endpoint

```http
GET https://api.verifik.co/v2/pa/lawyer/idoneidad
```

Une correspondance contient le nom, le numéro d'idoneidad et le statut. Un numéro inconnu est un 404 `NotFound`.

### Headers

| Nom | Valeur | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Format de la requête |
| Accept | `application/json` | Format de la réponse |
| Authorization | `Bearer <votre_token>` | JWT client |

### Parameters

| Nom | Type | Requis | Exemple | Description |
| :--- | :--- | :--- | :--- | :--- |
| `idoneidad` | string | **Conditionnel** | `12345` | Numéro d'idoneidad de l'avocat, 1 à 10 chiffres. Alias : `licenseNumber`. L'un des deux est obligatoire. |
| `issueDate` | string | Non | `01-02-2010` | Date de délivrance facultative au format `DD-MM-YYYY`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/pa/lawyer/idoneidad",
  params: {
    idoneidad: "12345",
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

url = "https://api.verifik.co/v2/pa/lawyer/idoneidad"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "idoneidad": "12345",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/pa/lawyer/idoneidad?idoneidad=12345" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "idoneidad": "12345",
    "fullName": "JUAN PEREZ",
    "status": "IDONEO",
    "issueDate": "01-02-2010"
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
  "message": "idoneidad or licenseNumber is required."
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

- Envoyez `idoneidad` ou `licenseNumber`.
- Chiffres seulement, 1 à 10.
- Les numéros inconnus sont des 404 `NotFound`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `idoneidad: "12345"` | 200 avec le dossier de l'avocat. |
| Valeur obligatoire absente | Omit `idoneidad` and `licenseNumber` | 409 MissingParameter. |
| Valeur inconnue | `idoneidad: "999999"` | 404 NotFound si le numéro est inconnu. |

401 when the bearer token is missing or rejected.
