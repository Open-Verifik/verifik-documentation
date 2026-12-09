# 🇨🇴 Medellín - Amendes de transit

> Consultez les amendes et comparendos locaux pour les véhicules immatriculés à Medellín via GET /v2/co/medellin/vehicle/fines.

> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/medellin-vehicle-fines/
### Endpoint

```
https://api.verifik.co/v2/co/medellin/vehicle/fines
```

Ce service renvoie les **amendes et comparendos locaux** pour une plaque à **Medellín, Colombie**, incluant les infractions, montants et infracteurs lorsque disponibles. Utilisez-le pour la **conformité municipale**, la **gestion de flotte** et la **due diligence** limitée aux registres de mobilité de Medellín.

Champs typiques : **`plate`**, **`informacionComparendo`**, **`valorTotalAdeudado`** et tableaux associés.

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `plate` | string | Yes | Plaque (5–8 caractères), sans espaces ni points. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/medellin/vehicle/fines", {
  params: { plate: "ABC10001" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/medellin/vehicle/fines"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "ABC10001"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
  "data": {
    "plate": "ABC10001",
    "informacionComparendo": [
      {
        "numeroComparendo": "MDL202400000001",
        "placa": "ABC10001",
        "fecha": "15/01/2024",
        "valor": 180000,
        "estado": "Pendiente",
        "codigoInfraccion": "C29",
        "descripcionInfraccion": "Transitar en sitios prohibidos."
      }
    ],
    "valorTotalAdeudado": 180000,
    "valorTotalPago": 0
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "\"plate\" is required"
}
```

### Remarques

- **Sandbox :** plaques **`ABC10001`**–**`ABC10010`** renvoient des fixtures ; **`ERR404`** → **404**.
- Couvre **Medellín uniquement** ; pour SIMIT national voir [SIMIT - Amendes](/vehicle-validation/colombia/simit-fines).
- La **disponibilité** du portail municipal peut varier ; des pannes peuvent renvoyer des erreurs **5xx**.
