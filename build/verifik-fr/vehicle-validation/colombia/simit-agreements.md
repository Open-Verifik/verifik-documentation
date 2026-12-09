# SIMIT - Accords de paiement

> Service d'accords de paiement SIMIT pour infractions routières

> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/simit-agreements/
### Endpoint

```
https://api.verifik.co/v2/co/simit/acuerdos
```

Le service Accords SIMIT propose une méthode efficace pour récupérer les accords de paiement liés aux infractions routières dans le système SIMIT colombien. En interrogeant le service avec les détails pertinents, vous obtenez des informations complètes sur les accords de paiement, dont les coordonnées du contrevenant, les numéros de résolution et les montants dus.

### En-têtes (Headers)

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Requis | Description |
| --- | --- | --- | --- |
| `documentType` | string | **Oui** | Type de document. Valeurs autorisées : `CC`, `PA`, `CE`, `TI`, `RC`. |
| `documentNumber` | string | **Oui** | Numéro de document à interroger, sans espaces ni points. |

### Requête (Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/simit/acuerdos", {
  params: {
    documentType: "CC",
    documentNumber: "123456789"
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/simit/acuerdos"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse (Response)

#### 200

```json
{
  "data": {
    "acuerdosPagos": [
      {
        "estadosResoluciones": "Acuerdo de pago",
        "fechaComparendo": "1900/01/01",
        "fechaResolucion": "2018/07/05",
        "noComparendo": "NO REPORTADO",
        "nombresInfractores": "PEPE SALGADO",
        "permitePago": "N",
        "resoluciones": "0003030",
        "secretarias": "Barrancabermeja",
        "total": "558864.0"
      }
    ]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "March 3, 2022 12:11 PM"}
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
  "message": "missing documentType. missing documentNumber"
}
```

### Notes

- Les accords SIMIT permettent aux contrevenants de régler leurs amendes routières en plusieurs versements.
- Le statut « Acuerdo de pago » indique un accord de paiement actif.
- `permitePago: "N"` signifie que le paiement n'est pas autorisé actuellement.
- Les montants sont exprimés en pesos colombiens (COP).
- Les numéros de résolution servent à suivre les accords.
