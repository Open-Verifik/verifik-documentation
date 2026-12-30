# SIBGA - Valeur commerciale du véhicule

> Valeur commerciale officielle du Ministerio de Transporte (SIBGA) pour une plaque colombienne, rapprochée automatiquement du RUNT.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/sibga-vehicle-valuation/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sibga/valuation`

Envoyez plate en paramètre de requête. documentType et documentNumber sont facultatifs et doivent être envoyés ensemble. period est l’année imposable, de 2016 à l’année en cours, et vaut l’année en cours s’il est omis. La réponse contient la valeur commerciale, le tableau par année-modèle, l’enregistrement SIBGA rapproché et un indicat…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque colombienne, 5 à 9 caractères alphanumériques. Example: `CUT984`. |
| `documentType` | `string` | No | — | Type de document du titulaire. L’un de CC, CE, PA, NIT. Obligatoire avec documentNumber. |
| `documentNumber` | `string` | No | — | Numéro de document du titulaire, sans espaces ni ponctuation. Obligatoire avec documentType. Example: `63535790`. |
| `period` | `number` | No | — | Année imposable, de 2016 à l’année en cours. Par défaut, l’année en cours. Example: `2026`. |

### Example Query

```json
{
  "plate": "CUT984",
  "documentType": "CC",
  "documentNumber": "63535790",
  "period": "2026"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "CUT984",
    "period": 2026,
    "model": 2012,
    "valuation": {
      "commercialValue": 12180000,
      "currency": "COP",
      "period": 2026,
      "model": 2012
    },
    "valuesByModel": [
      {
        "model": 2025,
        "commercialValue": 45200000
      },
      {
        "model": 2012,
        "commercialValue": 12180000
      },
      {
        "model": 2001,
        "commercialValue": 6100000
      }
    ],
    "matched": {
      "avalId": "63441603",
      "vehicleType": {
        "id": "1",
        "name": "AUTOMOVILES"
      },
      "vehicleClass": {
        "id": "1",
        "name": "AUTOMOVIL"
      },
      "brand": {
        "id": "128",
        "name": "KIA"
      },
      "line": {
        "id": "26457",
        "name": "RIO UB EX"
      },
      "cylinderCapacity": "1400",
      "score": 1
    },
    "confidence": {
      "overall": "exact",
      "line": {
        "score": 1,
        "tier": "exact"
      },
      "brand": {
        "score": 1,
        "tier": "exact"
      },
      "vehicleClass": {
        "score": 1,
        "tier": "exact"
      }
    },
    "needsReview": false,
    "reviewReason": null,
    "alternatives": [],
    "certificateUrl": "https://web.mintransporte.gov.co/Sibga/Home/GenerarCertificado?id=63441603&modelo=2012&periodo=2026",
    "runtSource": {
      "plate": "CUT984",
      "marca": "KIA",
      "linea": "RIO UB EX",
      "modelo": "2012",
      "cilindraje": "1396",
      "claseVehiculo": "AUTOMOVIL",
      "tipoServicio": "Particular"
    },
    "source": "SIBGA"
  },
  "signature": {
    "dateTime": "October 9, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
}
```

#### 200 (non valorisé)

```json
{
  "data": {
    "plate": "QTO942",
    "period": 2026,
    "model": 2026,
    "valuation": null,
    "valuesByModel": [
      {
        "model": 2025,
        "commercialValue": 180000000
      }
    ],
    "matched": {
      "avalId": "94222603",
      "vehicleType": {
        "id": "5",
        "name": "ELECTRICOS"
      },
      "vehicleClass": {
        "id": "726",
        "name": "AUTOMOVIL"
      },
      "brand": {
        "id": "223",
        "name": "TESLA"
      },
      "line": {
        "id": "47175",
        "name": "MODEL Y"
      },
      "cylinderCapacity": null,
      "score": 0.925
    },
    "confidence": {
      "overall": "high",
      "line": {
        "score": 0.95,
        "tier": "high"
      },
      "brand": {
        "score": 1,
        "tier": "exact"
      },
      "vehicleClass": {
        "score": 0.8,
        "tier": "high"
      }
    },
    "needsReview": true,
    "reviewReason": "model_not_valued_in_period",
    "alternatives": [],
    "certificateUrl": null,
    "runtSource": {
      "plate": "QTO942",
      "marca": "TESLA",
      "linea": "MODELO Y",
      "modelo": "2026",
      "claseVehiculo": "CAMIONETA"
    },
    "source": "SIBGA"
  },
  "signature": {
    "dateTime": "October 9, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "\"plate\" is required"
}
```

Renvoie la valeur commerciale officielle du **Ministerio de Transporte (SIBGA)** pour un véhicule colombien. Verifik interroge la plaque dans le **RUNT** et rapproche marque, ligne, classe, carburant et cylindrée du catalogue SIBGA. Aucune table d’équivalence à maintenir.

Envoyez la plaque seule, ou la plaque avec le document du titulaire. Avec un document, le RUNT est interrogé par plaque et titulaire, comme [Véhicule par plaque (complet)](/verifik-fr/vehicle-validation/colombia/runt-vehicle-by-plate). Sans document, la recherche suit [Véhicule par plaque uniquement](/verifik-fr/vehicle-validation/colombia/runt-vehicle-by-plate-only).

Utilisez-le pour la souscription d’assurance, le crédit et la valorisation de flotte lorsque l’assiette fiscale doit venir de SIBGA.

## Que renvoie l’API ?

- **`valuation`** — valeur commerciale en **COP** pour l’année-modèle. `null` lorsque SIBGA ne valorise pas cette année (les véhicules plus récents que la période sont valorisés sur facture)
- **`valuesByModel`** — valeur commerciale pour environ **25** années-modèle, jusqu’à l’année précédant la période
- **`matched`** — type, classe, marque, ligne, cylindrée SIBGA et **`avalId`** du certificat
- **`confidence`** — force du rapprochement de la ligne, de la marque et de la classe (`exact`, `high`, `medium`, `low` ou `none`)
- **`needsReview`** / **`reviewReason`** — lorsque le rapprochement est faible, que SIBGA a rejeté la recherche, qu’aucune ligne ne correspond, ou que l’année-modèle n’est pas valorisée
- **`alternatives`** — autres lignes du catalogue examinées, avec un score
- **`certificateUrl`** — PDF officiel SIBGA lorsqu’une valeur est renvoyée
- **`runtSource`** — marque, ligne, modèle, classe et cylindrée RUNT utilisés pour le rapprochement
- Une réponse **signée** par Verifik

## Référence API

### Remarques

- Le code AppFeature est **`colombia_api_vehicle_valuation_sibga`**.
- Un corps avec **`valuation: null`** reste un **HTTP 200**. Lisez **`reviewReason`** : `model_not_valued_in_period`, `low_confidence_match`, `no_matching_line` ou `sibga_search_rejected`.
- **`documentType`** et **`documentNumber`** doivent être envoyés ensemble, ou tous les deux omis.
- Les classes non prises en charge, comme une semi-remorque, renvoient **404**.
- En sandbox, les plaques **`AA123BA`–`AA123BF`**, **`AA123BH`** et **`AA123BI`** renvoient des véhicules distincts valorisés. **`AA123BG`** renvoie **200** avec `reviewReason: model_not_valued_in_period`. **`AA123BJ`** et **`ERR40401`** renvoient **404**. Le document **`90040401`** renvoie **404** et **`90050001`** renvoie **500**.
- Recherches RUNT liées : [véhicule par plaque](/verifik-fr/vehicle-validation/colombia/runt-vehicle-by-plate) et [véhicule par plaque uniquement](/verifik-fr/vehicle-validation/colombia/runt-vehicle-by-plate-only).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/sibga/valuation
```

- Paramètres de requête : `plate`, `documentType`, `documentNumber`, `period`
