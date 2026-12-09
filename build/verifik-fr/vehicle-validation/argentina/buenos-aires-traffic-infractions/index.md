# Buenos Aires — Infractions routières

> Vérifiez les infractions routières de Buenos Aires par plaque d'immatriculation argentine.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/argentina/buenos-aires-traffic-infractions/

### Point d'accès

```
GET https://api.verifik.co/v2/ar/buenos-aires/traffic-infractions
```

Utilisez ce point d'accès pour vérifier si une plaque présente des infractions routières à Buenos Aires. La réponse inclut la plaque, le total des enregistrements, les numéros de dossier et d'acte, le statut, les montants, l'autorité émettrice, les dates et les détails d'infraction lorsque des enregistrements sont trouvés.

### En-têtes

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom | Type | Requis | Description |
| ---- | ---- | -------- | ----------- |
| `plate` | string | **Yes** | Format Mercosur `AA-123-BB` (envoyez `AA123BB`, sans espaces ni ponctuation). |

### Requête

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/ar/buenos-aires/traffic-infractions', {
  params: { plate: 'AA123BB' },
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

console.log(data);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/ar/buenos-aires/traffic-infractions"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "AA123BB"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Réponse

#### 200

```json
{
  "data": {
    "plate": "AA123BB",
    "totalRecords": "1",
    "infractions": [
      {
        "caseNumber": "BA-10000001",
        "actNumber": "ACT-10000001",
        "status": "Pendiente",
        "isExpired": false,
        "totalAmount": "10012501",
        "details": [
          {
            "article": "Ley 24.449",
            "description": "Exceso de velocidad"
          }
        ],
        "issuingAuthority": "Buenos Aires",
        "infractionDate": "2026-01-15T12:00:00.000Z",
        "issueDate": "2026-01-16T12:00:00.000Z",
        "dueDate": "2026-02-15T12:00:00.000Z"
      }
    ]
  },
  "signature": {
    "dateTime": "July 1, 2026 10:00 AM",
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
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Champs de réponse

| Champ | Type | Description |
| ----- | ---- | ----------- |
| `plate` | string | Plaque normalisée. |
| `totalRecords` | string | Nombre d'enregistrements renvoyés par la source. |
| `infractions` | object[] | Enregistrements d'infractions associés à la plaque. |
| `infractions[].caseNumber` | string \| null | Numéro de dossier. |
| `infractions[].actNumber` | string \| null | Numéro d'acte. |
| `infractions[].status` | string \| null | Statut public du dossier. |
| `infractions[].isExpired` | boolean \| null | Indique si l'enregistrement est expiré. |
| `infractions[].totalAmount` | string \| null | Montant total renvoyé par la source. |
| `infractions[].details` | object[] | Articles et descriptions de l'infraction. |

### Remarques

- Ce point d'accès est limité aux infractions routières de Buenos Aires.
- `infractions` peut être un tableau vide lorsque la plaque n'a pas d'infractions renvoyées.
