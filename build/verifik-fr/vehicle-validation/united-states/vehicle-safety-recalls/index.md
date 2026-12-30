# États-Unis — Rappels de sécurité des véhicules

> Consultez les rappels de sécurité automobile officiels, les campagnes de sécurité et les enquêtes sur les défauts des véhicules américains par VIN ou par marque/modèle/année.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/united-states/vehicle-safety-recalls/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle/recalls`

Recherchez les rappels de sécurité automobile ouverts et les campagnes pour défaut par VIN ou par combinaison marque/modèle/année.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Conditional | — | Numéro d'identification du véhicule normalisé à 17 caractères (par exemple, 5YJSA1E26MF123456). Requis si make, model et modelYear ne sont pas fournis. |
| `make` | `string` | Conditional | — | Marque du constructeur du véhicule (par exemple, TESLA, FORD, TOYOTA). Requis si vin n'est pas fourni. |
| `model` | `string` | Conditional | — | Nom du modèle du véhicule (par exemple, MODEL S, F-150, CAMRY). Requis si vin n'est pas fourni. |
| `modelYear` | `string` | Conditional | — | Année-modèle à 4 chiffres (par exemple, 2021). Requis si vin n'est pas fourni. |

### Example Query

```json
{
  "vin": "5YJSA1E26MF123456"
}
```

### Sample Responses

#### 200 (Active Recalls Found)

```json
{
  "data": {
    "vin": "5YJSA1E26MF123456",
    "make": "TESLA",
    "model": "MODEL S",
    "modelYear": "2021",
    "recallsCount": 2,
    "hasRecalls": true,
    "recalls": [
      {
        "campaignNumber": "21V001000",
        "component": "FORWARD COLLISION AVOIDANCE",
        "summary": "The forward-facing cameras may experience intermittent communication loss.",
        "consequence": "Intermittent camera communication may disable safety assist features, increasing crash risk.",
        "remedy": "The manufacturer will inspect and deploy an over-the-air firmware update free of charge.",
        "reportReceivedDate": "2021-01-15"
      },
      {
        "campaignNumber": "21V002000",
        "component": "SEAT BELTS:FRONT:RETRACTOR",
        "summary": "Front row seat belt shoulder anchors may not have been secured properly during assembly.",
        "consequence": "An unanchored seat belt may not adequately restrain an occupant in a collision.",
        "remedy": "Dealers will inspect and tighten the anchor fasteners to proper torque specification.",
        "reportReceivedDate": "2021-06-20"
      }
    ]
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (No Open Recalls)

```json
{
  "data": {
    "vin": "1HGCR2F83HA000000",
    "make": "HONDA",
    "model": "ACCORD",
    "modelYear": "2017",
    "recallsCount": 0,
    "hasRecalls": false,
    "recalls": []
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "Either vin or the combination of (make, model, modelYear) must be provided."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official vehicle safety authority service is temporarily unavailable. Please retry shortly."
}
```

L'**API de rappels de sécurité des véhicules aux États-Unis** interroge les registres fédéraux officiels de sécurité automobile pour récupérer les campagnes de sécurité actives, les corrections de défauts non effectuées et les rappels des constructeurs concernant les véhicules à moteur circulant sur les routes américaines.

Qu'il s'agisse de contrôler un véhicule précis par son numéro d'identification unique à 17 caractères (VIN) ou d'examiner toute une flotte commerciale par marque, modèle et année-modèle, cet endpoint fournit les résumés des défauts, les conséquences des risques, les mesures correctives et les numéros d'identification des campagnes, directement auprès de l'autorité officielle de sécurité des véhicules.

---

## Référence de l'API

### Remarques

- **Normes fédérales de sécurité :** les campagnes de rappel reflètent les constats officiels de défauts et les notifications de sécurité coordonnés par l'autorité officielle de sécurité des véhicules, conformément aux Federal Motor Vehicle Safety Standards (FMVSS).
- **Gestion de flotte et souscription :** les assureurs, les organismes de crédit automobile et les gestionnaires de flotte utilisent cet endpoint pour repérer les véhicules nécessitant des réparations urgentes avant d'approuver des locations ou d'émettre des polices commerciales.
- **Gratuité des réparations :** en vertu de la loi fédérale américaine, les réparations liées aux rappels de sécurité sont effectuées gratuitement par les concessionnaires agréés de la marque, quels que soient l'historique de propriété du véhicule ou l'état de sa garantie.

---

## Tests en sandbox

Utilisez les paramètres de test suivants en mode Sandbox pour simuler chaque scénario de réponse sans consommer de crédits de production :

| Scénario | Paramètres à envoyer | Statut HTTP et résultat attendus |
| :--- | :--- | :--- |
| **Véhicule avec rappels (par VIN à 17 caractères)** | `vin: "5YJSA1E26MF123456"` | `200 OK` — `make: "TESLA"`, `model: "MODEL S"`, `modelYear: "2021"`, `recallsCount: 2`, `hasRecalls: true` |
| **Véhicule avec rappels (par marque/modèle/année)** | `make: "TESLA"`, `model: "MODEL S"`, `modelYear: "2021"` | `200 OK` — `recallsCount: 2`, `hasRecalls: true`, détails complets des campagnes de rappel |
| **VIN introuvable** | `vin: "00000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **Paramètres manquants** | Omettez `vin` et `make`/`model`/`modelYear` | `409 Conflict` — `code: "MissingParameter"` |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/usa/vehicle/recalls
```

- Paramètres de requête : `vin`, `make`, `model`, `modelYear`
