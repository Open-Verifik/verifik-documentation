# Colombie — Concordats et liquidations financières

> Filtrez les concordats et liquidations de la Superintendencia Financiera. Une absence nette est un HTTP 200 avec inConcordatoOrLiquidation à false.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/colombia-financial-insolvency/

La consultation d'**insolvabilité financière** lit les concordats et liquidations de la Superintendencia Financiera. Envoyez un NIT ou un nom. `inConcordatoOrLiquidation` vaut true seulement s'il y a une procédure. Une société sans procédure reste un HTTP 200, avec l'indicateur à false. Cette route n'utilise pas 404 pour cette absence nette.

## Ce que l'appel renvoie

- `inConcordatoOrLiquidation`
- `status` et `entityType`
- `matches` vide en cas d'absence nette

## Cas d'usage

- Arrêtez l'entrée en relation d'une entité déjà en liquidation.
- Conservez un filtrage net comme 200.
- Cherchez par NIT ou raison sociale.

---

## Référence de l'API

### Endpoint

```http
GET https://api.verifik.co/v2/co/superfinanciera/concordatos
```

Une correspondance contient `status`, `entityType` et `inConcordatoOrLiquidation` à true. Une absence nette reste en HTTP 200 avec l'indicateur à false.

### Headers

| Nom | Valeur | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Format de la requête |
| Accept | `application/json` | Format de la réponse |
| Authorization | `Bearer <votre_token>` | JWT client |

### Parameters

| Nom | Type | Requis | Exemple | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Conditionnel** | `900123456` | NIT ou numéro. Alias `nit`. Obligatoire sans nom. |
| `businessName` | string | **Conditionnel** | `EJEMPLO SAS` | Nom. Alias `companyName` et `fullName`. Obligatoire sans numéro. |
| `documentType` | string | Non | `NIT` | Facultatif : `NIT`, `CC`, `CE`, `PAS`, `TI`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/superfinanciera/concordatos",
  params: {
    documentNumber: "860000001",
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

url = "https://api.verifik.co/v2/co/superfinanciera/concordatos"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "860000001",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/superfinanciera/concordatos?documentNumber=860000001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentNumber": "860000001",
    "businessName": "FINANCIERA EJEMPLO SA",
    "inConcordatoOrLiquidation": true,
    "status": "EN LIQUIDACION FORZOSA ADMINISTRATIVA",
    "entityType": "Sociedad comisionista"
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
  "message": "missing parameter"
}
```

#### 200 (Sans correspondance)

```json
{
  "data": {
    "documentNumber": "800000111",
    "matches": [],
    "inConcordatoOrLiquidation": false,
    "status": "ACTIVA / SIN PROCESO DE CONCORDATO O LIQUIDACION"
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

- Une absence nette est un HTTP 200 avec `inConcordatoOrLiquidation` à false.
- Envoyez un numéro ou un nom.
- Ne mappez pas ce 200 sur un 404.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "860000001"` | 200 avec inConcordatoOrLiquidation à true en cas de correspondance. |
| Valeur obligatoire absente | Omit number and name | 409 si aucune valeur n'est envoyée. |
| Valeur inconnue | `documentNumber: "800000111"` | 200 avec inConcordatoOrLiquidation à false. Une absence nette n'est pas un 404. |

401 when the bearer token is missing or rejected.
