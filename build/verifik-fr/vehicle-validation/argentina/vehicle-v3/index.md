# 🇦🇷 Argentine — Véhicule v3

> Obtenez les détails d'un véhicule argentin par plaque, y compris les identifiants, le statut de police active et les données de fiche technique lorsqu'elles sont disponibles.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/argentina/vehicle-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/ar/vehicle`

Utilisez cet endpoint pour récupérer les détails d'un véhicule argentin à partir de la plaque. La réponse inclut des identifiants normalisés tels que le numéro de moteur, le châssis, la marque, le modèle, l'année, la couleur, le type d'unité, le statut de police active et les champs de fiche technique lorsqu'ils sont disponibles.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Format Mercosur AA-123-BB (envoyez AA123BB, sans espaces ni ponctuation). |

### Example Query

```json
{
  "plate": "AA123BB"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "TOYOTA",
    "chassis": "AR10000001CH",
    "color": "BLANCO",
    "engineNumber": "AR10000001M",
    "isActivePolicyFound": false,
    "model": "COROLLA 2020",
    "modelGroup": "COROLLA",
    "plate": "AA123BB",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.6L",
        "fuel": "NAFTA",
        "powerHp": "110"
      },
      "performance": {
        "cityConsumption": "10 km/L",
        "highwayConsumption": "14 km/L"
      },
      "dimensions": {
        "doors": "4",
        "occupants": "5"
      }
    },
    "type": "AUTOMOVIL",
    "year": "2020"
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

### Champs de la réponse

| Champ | Type | Description |
| ----- | ---- | ----------- |
| `plate` | string | Plaque normalisée. |
| `engineNumber` | string \| null | Numéro de moteur lorsqu'il est disponible. |
| `chassis` | string \| null | Identifiant de châssis lorsqu'il est disponible. |
| `year` | string \| null | Année du véhicule. |
| `brand` | string \| null | Marque du véhicule. |
| `modelGroup` | string \| null | Famille ou groupe de modèle. |
| `model` | string \| null | Libellé modèle/version. |
| `color` | string \| null | Couleur enregistrée. |
| `type` | string \| null | Type d'unité du véhicule. |
| `isActivePolicyFound` | boolean | Indique si une police active a été trouvée. |
| `technicalSheet` | object \| null | Données de fiche technique lorsqu'elles sont disponibles. |

### Remarques

- `technicalSheet` peut être `null` ou partiellement renseigné lorsque les données techniques correspondantes ne sont pas disponibles.
- Le service normalise la casse de la plaque avant la consultation.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v3/ar/vehicle
```

- Paramètres de requête : `plate`
