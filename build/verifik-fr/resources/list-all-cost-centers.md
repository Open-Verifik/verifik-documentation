# Lister les centres de coût

> Listez les centres de coût du compte, avec des filtres pour l'état, le pays et la page.

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-cost-centers/
### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers`

Renvoie les centres de coût de votre compte, triés par pays puis par nom.

#### en-têtes

| Nom           | Valeur             |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### paramètres de requête

#### `active`

**Type :** boolean
**Requis :** Non

`true` ne renvoie que les actifs. `false` ne renvoie que les inactifs. Omettez-le pour les deux.

#### `country`

**Type :** string
**Requis :** Non

Code pays ISO-2, par exemple `ES`.

#### `page`

**Type :** number
**Requis :** Non

Numéro de page, à partir de 1.

#### `limit`

**Type :** number
**Requis :** Non

Éléments par page. 50 par défaut, 100 au maximum.

### Exemple de requête

#### cURL

```bash
curl "https://api.verifik.co/v2/cost-centers?active=true&country=ES&page=1&limit=50" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "get",
  url: "https://api.verifik.co/v2/cost-centers",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
  },
  params: {
    active: true,
    country: "ES",
    page: 1,
    limit: 50
  }
};

axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
})
.catch((error) => {
  console.log(error);
});
```

#### Python

```python
import os
import requests

response = requests.get(
    "https://api.verifik.co/v2/cost-centers",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    params={"active": "true", "country": "ES", "page": 1, "limit": 50},
)

print(response.json())
```

### Exemple de réponse

#### 200 OK

```json
{
  "data": [
    {
      "_id": "6acfbdda92451bac5d0a7ebe",
      "client": "69c2b824295cd7d276e478ad",
      "name": "Opérations Espagne",
      "code": "SPAIN-OPS",
      "country": "ES",
      "active": true,
      "createdAt": "2026-10-14T17:37:30.469Z",
      "updatedAt": "2026-10-14T17:37:30.469Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1,
  "limit": 50
}
```

Chaque élément de `data` est un [objet centre de coût](/verifik-fr/resources/the-cost-center-object).

## Réponses d'erreur

Une requête invalide, par exemple un `limit` supérieur à 100 ou un `country` qui n'a pas deux lettres :

```json
{
  "message": "\"limit\" must be less than or equal to 100",
  "code": "MissingParameter"
}
```
