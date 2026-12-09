# 🇨🇱 Chili — Véhicule volé

> Vérifiez si un véhicule chilien a un signalement de vol actif (encargo por robo o hurto).
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/chile/vehicle-stolen/

Vérifiez si un véhicule chilien a un **signalement de vol actif** (*encargo por robo o hurto*).

Charge utile signée lorsque la consultation répond :

- **`plate`** — Plaque chilienne (Patente), **4–7** caractères alphanumériques
- **`hasTheftReport`** — `true` s'il y a un encargo actif ; `false` sinon
- **`description`** — texte de statut (ex. `NO REGISTRA ENCARGO Vigentes`)
- **`theftReport`** — objet du signalement : **`typeCode`**, **`plateOriginal`**, **`plateFormatted`**, **`reportDate`**, **`partiallyResolved`**, **`items`**
- **`items[]`** — pièces volées : **`name`**, **`description`**, **`serial`**, **`resolvedDate`**, **`delivered`**, **`deliveryDate`**, **`type`**
- Réponse **signée** Verifik

Utile pour la **souscription d'assurance**, l'**onboarding de flottes** et la **due diligence** avant d'enregistrer ou de financer un véhicule chilien.

### Endpoint

```
GET v2/cl/vehicle-stolen
```

Champs typiques : **`plate`**, **`hasTheftReport`**, **`description`** et **`theftReport`**. Un véhicule sans encargo actif renvoie quand même **HTTP 200**.

### En-têtes

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `plate` | string | **Yes** | Plaque chilienne (Patente), 4–7 caractères alphanumériques. | `PTKX93` |

### Requête

#### Node.js

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/cl/vehicle-stolen", {
  params: { plate: "PTKX93" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/cl/vehicle-stolen"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "PTKX93"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200 Aucun signalement

```json
{
  "data": {
    "description": "NO REGISTRA ENCARGO Vigentes",
    "hasTheftReport": false,
    "plate": "PTKX93",
    "theftReport": {
      "typeCode": 0,
      "plateOriginal": "PTKX93",
      "plateFormatted": null,
      "reportDate": "",
      "partiallyResolved": false,
      "items": []
    }
  },
  "signature": {
    "dateTime": "September 3, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 Signalement de vol

```json
{
  "data": {
    "description": "REGISTRA ENCARGO Vigentes",
    "hasTheftReport": true,
    "plate": "NG8245",
    "theftReport": {
      "typeCode": 1,
      "plateOriginal": "NG8245",
      "plateFormatted": "NG☆82·45",
      "reportDate": "22-07-2026 11:40:45",
      "partiallyResolved": false,
      "items": [
        {
          "name": null,
          "description": "Patente Delantera",
          "serial": "NG.8245",
          "resolvedDate": null,
          "delivered": "No",
          "deliveryDate": null,
          "type": 1
        },
        {
          "name": null,
          "description": "VIN",
          "serial": "KMHVF21NPSU188119",
          "resolvedDate": null,
          "delivered": "No",
          "deliveryDate": null,
          "type": 3
        },
        {
          "name": null,
          "description": "MOTOR",
          "serial": "G4EKS443358",
          "resolvedDate": null,
          "delivered": "No",
          "deliveryDate": null,
          "type": 4
        }
      ]
    }
  },
  "signature": {
    "dateTime": "September 3, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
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

- **Aucun signalement actif** renvoie **HTTP 200** avec **`hasTheftReport: false`** — ce n'est pas un 404.
- **Mode sandbox :** la plaque **`PTKX93`** renvoie un profil sans encargo ; **`NG8245`** renvoie un signalement de vol.
- Un format de plaque invalide renvoie **409** `invalid_plate_format`.
- La **disponibilité** du registre dépend de l'environnement ; une panne peut renvoyer **409** timeout.
