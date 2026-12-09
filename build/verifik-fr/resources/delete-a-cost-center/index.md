# Désactiver un centre de coût

> Désactivez un centre de coût pour qu'il ne soit plus assigné aux nouvelles requêtes. L'historique d'usage est conservé.

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/delete-a-cost-center/
### Endpoint

**DELETE** `https://api.verifik.co/v2/cost-centers/{id}`

Désactive un centre de coût. L'enregistrement n'est pas supprimé : `active` passe à `false` et l'historique d'usage reste attaché. Les nouvelles requêtes ne peuvent plus utiliser ce centre.

#### en-têtes

| Nom           | Valeur             |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

#### paramètres de chemin

#### `id`

**Type :** string
**Requis :** Oui

L'id du centre de coût à désactiver.

### Exemple de requête

#### cURL

```bash
curl -X DELETE "https://api.verifik.co/v2/cost-centers/6acfbdda92451bac5d0a7ebe" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

#### Node.js

```javascript
const axios = require("axios");

const config = {
  method: "delete",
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

response = requests.delete(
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
    "active": false,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T18:05:44.010Z"
  }
}
```

Envoyez `active: true` sur [Mettre à jour un centre de coût](/verifik-fr/resources/update-a-cost-center) pour le réactiver.

## Réponses d'erreur

```json
{
  "message": "cost_center_not_found",
  "code": "NotFound"
}
```
