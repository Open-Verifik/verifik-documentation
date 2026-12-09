# Pérou — Diplômes SUNEDU et RENACYT de CONCYTEC

> Vérifiez les diplômes universitaires péruviens et l'inscription des chercheurs RENACYT de CONCYTEC.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/peru-renacyt/

La consultation **RENACYT** lit les diplômes SUNEDU et le registre des chercheurs de CONCYTEC. Envoyez au moins l'un de `documentNumber` (alias `dni`), `codigoRegistro`, `orcid` ou `fullName`. Si vous envoyez un numéro, `documentType` vaut `DNI` par défaut.

## Ce que l'appel renvoie

- Champs de diplôme et de chercheur
- `codigoRegistro` et `orcid` s'ils existent
- `fullName` et `documentNumber`

## Cas d'usage

- Confirmez un chercheur avant une bourse.
- Rapprochez un ORCID d'un DNI.
- Lisez le code RENACYT pour un dossier d'embauche.

---

## Référence de l'API

### Endpoint

```http
GET https://api.verifik.co/v2/pe/education/renacyt
```

Une correspondance peut contenir le diplôme, le code RENACYT et l'ORCID. Sans ligne, c'est un 404 `NotFound`.

### Headers

| Nom | Valeur | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Format de la requête |
| Accept | `application/json` | Format de la réponse |
| Authorization | `Bearer <votre_token>` | JWT client |

### Parameters

| Nom | Type | Requis | Exemple | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Conditionnel** | `12345678` | DNI ou autre numéro. Alias : `dni`. `documentType` par défaut est `DNI`. Aussi `CE`, `PASAPORTE`, `PTP`. |
| `codigoRegistro` | string | **Conditionnel** | `REN-100` | Code de registre RENACYT. Il suffit seul. |
| `orcid` | string | **Conditionnel** | `0000-0002-1825-0097` | ORCID, 10 à 30 caractères. Il suffit seul. |
| `fullName` | string | **Conditionnel** | `LUCIA QUISPE` | Nom du chercheur. Il suffit seul. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/pe/education/renacyt",
  params: {
    documentType: "DNI",
    documentNumber: "12345678",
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

url = "https://api.verifik.co/v2/pe/education/renacyt"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "DNI",
    "documentNumber": "12345678",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/pe/education/renacyt?documentType=DNI&documentNumber=12345678" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12345678",
    "fullName": "LUCIA QUISPE",
    "codigoRegistro": "REN-100",
    "orcid": "0000-0002-1825-0097"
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
  "message": "At least one of documentNumber (or dni), codigoRegistro, orcid, or fullName must be provided."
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

- Envoyez un document, un code RENACYT, un ORCID ou un nom.
- Les numéros de document ont par défaut le type `DNI`.
- Sans ligne au registre, c'est un 404 `NotFound`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentType: "DNI"`, `documentNumber: "12345678"` | 200 avec des champs de diplôme ou de chercheur. |
| Valeur obligatoire absente | Omit every search value | 409 MissingParameter. |
| Valeur inconnue | `documentNumber: "00000000"` | 404 NotFound si ni SUNEDU ni RENACYT n'ont de ligne. |

401 when the bearer token is missing or rejected.
