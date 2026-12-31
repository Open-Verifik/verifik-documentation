# 🇪🇨 Équateur — Vérification véhicule

> Consultez les détails d’immatriculation d’un véhicule équatorien par plaque, y compris les données de fiche technique lorsqu’elles sont disponibles via GET /v3/ec/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/ecuador/vehicle-by-plate/

### Endpoint

**GET** `https://api.verifik.co/v3/ec/vehiculo/placa`

Interrogez un véhicule équatorien par plate (sans espaces ni points). La réponse peut inclure brand, model, year, vin, engineNumber, vehicleClass, vehicleType, color, serviceType, revision et technicalSheet (engine, performance, dimensions) lorsqu’ils sont disponibles. Utile pour la vérification, l’assurance, les flottes et la conformité.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque à consulter, sans espaces ni points. Example: `PBB3239`. |

### Example Query

```json
{
  "plate": "PBB3239"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "CHEVROLET",
    "color": "BLANCO",
    "engineNumber": "ENG10000001",
    "manufactureCountry": "ECUADOR",
    "model": "ONIX LTZ",
    "plate": "PBB3239",
    "previousPlate": null,
    "revision": {
      "registrationFrom": "01-01-2023",
      "registrationUntil": "01-01-2028",
      "lastInspectionYear": "2024",
      "lastInspectionFrom": "01-06-2024",
      "lastInspectionTo": null,
      "inspections": []
    },
    "serviceType": "USO PARTICULAR",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.4L",
        "fuel": "Petrol (Gasoline)",
        "powerHp": "98 Hp"
      },
      "performance": {
        "cityConsumption": "8.5 l/100 km",
        "highwayConsumption": "6.2 l/100 km"
      },
      "dimensions": {
        "doors": "4",
        "occupants": "5",
        "length": "4500 mm"
      }
    },
    "vehicleClass": "AUTOMOVIL",
    "vehicleType": "SEDAN",
    "vin": "VIN10000001",
    "year": "2019"
  },
  "signature": {
    "dateTime": "July 17, 2026 3:00 PM",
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
  "message": "plate format invalid."
}
```

Ce service renvoie les informations d’un véhicule immatriculé en Équateur à partir de la plaque (**`plate`**) : marque, modèle, année, type, VIN, numéro de moteur, métadonnées de révision et champs de fiche technique lorsqu’ils sont disponibles.

### Remarques

- `technicalSheet` peut être `null` ou partiellement renseigné lorsque les données techniques correspondantes ne sont pas disponibles.
- `revision` peut être `null` ou partiellement renseigné selon la disponibilité.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

- Paramètres de requête : `plate`
