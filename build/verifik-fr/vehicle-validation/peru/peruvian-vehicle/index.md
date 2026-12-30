# Pérou — Informations véhicule

> Consultez les détails d’un véhicule péruvien par plaque, y compris les identifiants et les données de fiche technique lorsqu’elles sont disponibles via GET /v3/pe/vehiculo/placa.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/peru/peruvian-vehicle/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/vehiculo/placa`

Interrogez un véhicule péruvien par plate (sans espaces ni points). La réponse peut inclure brand, model, year, engineSerial, chasisSerial, vin, serial, color, status, owners et technicalSheet (engine, performance, dimensions) lorsqu’ils sont disponibles. Utile pour la vérification, l’assurance, les flottes et la conformité.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Numéro de plaque à consulter, sans espaces ni points. Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "TOYOTA",
    "chasisSerial": "CH000001",
    "color": "PLATA METALICO",
    "engineSerial": "EN000001",
    "model": "COROLLA XLI",
    "office": "LIMA",
    "owners": [
      "SANDBOX OWNER"
    ],
    "plate": "ABC10001",
    "serial": "CH000001",
    "status": "EN CIRCULACION",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.5L",
        "fuel": "GASOLINA",
        "powerHp": "105"
      },
      "performance": {
        "cityConsumption": "12 km/L",
        "highwayConsumption": "15 km/L"
      },
      "dimensions": {
        "doors": "5",
        "occupants": "7"
      }
    },
    "vin": "CH000001",
    "year": "2022"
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
  "message": "missing plate\n"
}
```

Le service Informations véhicule du Pérou renvoie les détails enregistrés pour une plaque (**`plate`**) : marque, modèle, année, identifiants moteur et châssis, statut, propriétaires lorsqu’ils sont disponibles, et champs optionnels de fiche technique.

### Remarques

- `technicalSheet` peut être `null` ou partiellement renseigné lorsque les données techniques correspondantes ne sont pas disponibles.
- Les plaques sandbox telles que `ABC10001`–`ABC10010` renvoient des profils de démo stables.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

- Paramètres de requête : `plate`
