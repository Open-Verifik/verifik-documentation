# 🇨🇷 Costa Rica — Informations véhicule

> Consultation véhicule au Costa Rica par plaque d'immatriculation via GET /v2/cr/vehicle.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/costa-rica/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/vehicle`

Envoyez une requête GET avec le paramètre plate (sans espaces ni ponctuation). Une réponse réussie inclut les données structurées du véhicule, les champs propriétaire et les tableaux d'historique lorsqu'ils sont disponibles.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque à interroger, sans espaces ni points. Example: `AA123BA`. |

### Example Query

```json
{
  "plate": "AA123BA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "currentOwner": "MARIA ELENA LOPEZ GARCIA",
    "dataVehicle": {
      "engineDisplacement": "1600",
      "estateValue": "$15000000",
      "grossWeight": "1850 kg",
      "netWeight": "1420 kg",
      "noVin": "JTD00000001",
      "occupants": "5",
      "power": "120 HP",
      "traction": "4x2"
    },
    "infractions": [],
    "ownerHistory": [
      {
        "date": "15/01/2020",
        "fullName": "MARIA ELENA LOPEZ GARCIA"
      },
      {
        "date": "10/06/2015",
        "fullName": "JOSE ANTONIO PEREZ RODRIGUEZ"
      }
    ],
    "plate": "AA123BA",
    "vehicle": "TOYOTA COROLLA XLI"
  },
  "signature": {
    "dateTime": "July 27, 2026 3:00 PM",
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

Ce service retourne des informations détaillées sur un véhicule immatriculé au Costa Rica à partir de sa **plaque d'immatriculation**. Les données typiques incluent le propriétaire actuel, les caractéristiques du véhicule (cylindrée, valeur fiscale, poids, capacité, puissance, traction), l'historique des **infractions** et celui des **propriétaires précédents** lorsqu'ils sont exposés par la source.

Utilisez-le pour les vérifications de flotte, l'assurance et les flux de conformité.

## Fonctionnalités

- **Récupération d'informations véhicule** : obtenez les détails complets depuis le registre automobile costaricien.
- **Validation de plaque** : vérifiez les plaques d'immatriculation au Costa Rica.
- **Propriétaire actuel** : récupérez les coordonnées du propriétaire actuel.
- **Caractéristiques du véhicule** : cylindrée, valeur fiscale, poids, capacité, puissance et traction.
- **Historique des infractions** : accédez à l'historique complet des infractions routières.
- **Historique des propriétaires** : consultez la liste chronologique de tous les propriétaires précédents.
- **Autorité judiciaire** : informations sur l'autorité judiciaire en charge des infractions.
- **Informations de contravention** : numéros de contravention et de dossier pour les infractions.
- **Plusieurs langages de programmation** : exemples en JavaScript, Python, PHP et Swift.
- **Données en temps réel** : informations à jour sur le véhicule.
- **Gestion d'erreurs complète** : réponses d'erreur détaillées pour chaque scénario.
- **Intégration au registre costaricien** : accès direct à la base officielle des véhicules au Costa Rica.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/cr/vehicle
```

- Paramètres de requête : `plate`
