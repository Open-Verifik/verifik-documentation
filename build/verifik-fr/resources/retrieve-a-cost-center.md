# Consulter un centre de coût

> Consultez un centre de coût à partir de son id.

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/retrieve-a-cost-center/
### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

Renvoie un centre de coût de votre compte, avec son code, son pays et s'il est actif.

#### en-têtes

| Nom           | Valeur             |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### paramètres de chemin

#### `id`

**Type :** string
**Requis :** Oui

L'id du centre de coût renvoyé à la création.

### Exemple de requête

#### cURL

```bash
curl "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "get",
  url: "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_ACCESS_TOKEN"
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
    "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
)

print(response.json())
```

### Exemple de réponse

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "Opérations Espagne",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

`data` est l'[objet centre de coût](/verifik-fr/resources/the-cost-center-object).

## Réponses d'erreur

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```
