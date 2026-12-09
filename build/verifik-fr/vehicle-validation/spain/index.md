# Espagne

> Consulter les informations véhicule en Espagne par plaque d'immatriculation.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/spain/

## Référence de l'API

### Endpoint

```
https://api.verifik.co/v2/es/vehicle
```

Retourne les informations d'un véhicule pour une plaque d'immatriculation espagnole, incluant des champs comme la marque, le modèle, l'année et le type de véhicule lorsqu'une correspondance existe.

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

| Nom     | Type   | Requis  | Description                                    |
| ------- | ------ | ------- | ---------------------------------------------- |
| `plate` | string | **Oui** | Plaque d'immatriculation à interroger (sans espaces). |

### Requête (Request)

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/es/vehicle",
  params: { plate: "5684CCD" },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <votre_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/es/vehicle?plate=5684CCD" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <votre_token>"
```

### Réponse (Response)

#### 200

```json
{
  "data": {
    "plate": "5684CCD",
    "brand": "MAKE",
    "model": "MODEL",
    "year": "2020",
    "vehicleType": "SEDAN"
  },
  "signature": {
    "dateTime": "April 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "VHCL1"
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
  "message": "plate format invalid."
}
```

## Cas d'usage

- **Assurance et souscription** : confirmez les attributs d'un véhicule à partir de sa plaque.
- **Places de marché et logistique** : validez les véhicules de votre flotte ou listés sur votre plateforme.
- **Conformité** : appuyez les contrôles liés aux véhicules immatriculés en Espagne.
