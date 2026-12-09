# Pérou — Permis taxi SETARE Arequipa

> Vérifiez si un véhicule dispose d'un permis taxi SETARE actif à Arequipa via GET /v2/pe/vehiculo/setare-arequipa.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/peru/setare-arequipa/

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/setare-arequipa
```

Vérifie si un véhicule détient une autorisation taxi **SETARE** à Arequipa (Pérou) à partir de sa plaque (**`plate`**) et retourne `hasActivePermit`, `latestPermit` et `permits` depuis les registres municipaux officiels.

### En-têtes (Headers)

| Nom           | Valeur             |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom     | Type   | Requis  | Description                                                                   | Exemple  |
| ------- | ------ | ------- | ----------------------------------------------------------------------------- | -------- |
| `plate` | string | **Oui** | Numéro de plaque à consulter (6 caractères alphanumériques, ex. `V3D236`).    | `V3D236` |

### Requête (Request)

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/pe/vehiculo/setare-arequipa', {
  params: { plate: 'V3D236' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <votre_token>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <votre_token>"}
conn.request("GET", "/v2/pe/vehiculo/setare-arequipa?plate=V3D236", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### Réponse (Response)

#### 200

```json
{
  "data": {
    "hasActivePermit": true,
    "latestPermit": {
      "permitNumber": "24581",
      "manufactureYear": "2021",
      "plate": "ABC10001",
      "permitType": "Definitivo",
      "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
      "issueDate": "2024-03-15",
      "expirationDate": "2029-03-15",
      "status": "Vigente"
    },
    "permits": [
      {
        "permitNumber": "24581",
        "manufactureYear": "2021",
        "plate": "ABC10001",
        "permitType": "Definitivo",
        "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
        "issueDate": "2024-03-15",
        "expirationDate": "2029-03-15",
        "status": "Vigente"
      }
    ],
    "plate": "ABC10001"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

### Notes

- Saisissez `plate` sans espaces ni tirets (6 caractères alphanumériques).
- En **mode sandbox**, `ABC10001` retourne un permis actif (`Vigente`) et `ABC10002` retourne un permis expiré (`Vencido`).
