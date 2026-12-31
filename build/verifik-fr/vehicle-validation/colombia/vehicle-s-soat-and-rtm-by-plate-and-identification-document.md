# Validation SOAT et RTM au RUNT

> Vérifiez le SOAT et la révision técnico-mécanica (RTM) d'un véhicule colombien en temps réel.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/vehicle-s-soat-and-rtm-by-plate-and-identification-document/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehiculo`

Vérifiez le SOAT et la révision técnico-mécanica (RTM) d'un véhicule colombien en temps réel.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées are: CC, CE, PA, RC, NIT. |
| `documentNumber` | `string` | Yes | — | Numéro de document du propriétaire du véhicule, sans espaces ni points. Example: `123456789`. |
| `plate` | `string` | Yes | — | Plaque du véhicule à consulter. Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "plate": "XXXXX",
    "vehicleInformation": {
      "color": "PLATEADO",
      "brand": "CHERY",
      "line": "QQ3 SQR7080 S116",
      "status": "ACTIVO",
      "enrollmentDate": "07/10/2010",
      "plate": "XXXXX"
    },
    "soat": {
      "valid": true,
      "expeditionDate": "10/09/2021",
      "dueDate": "11/09/2022",
      "coverageStartDate": "12/09/2021",
      "soatNumber": "XXXXXX"
    },
    "techReview": {
      "valid": true,
      "reviewNumber": "XXXXX",
      "expeditionDate": "12/09/2021",
      "dueDate": "12/09/2022",
      "requireTechReview": true
    },
    "consultationDateTime": "2022-03-03T17:10:00.568Z"
  },
  "signature": {
    "dateTime": "March 3, 2022 12:10 PM",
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
  "message": "missing documentType\n. missing documentNumber\n. missing plate\n"
}
```

#### 409 - Invalid Document Type

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC]"
}
```

Verifik's SOAT and RTM Validation API provides real-time access to the status of mandatory documents for vehicles registered in Colombia: the Mandatory Traffic Accident Insurance (SOAT) and the Mechanical Technical Review (RTM).

Ce service est essentiel pour s'assurer que les véhicules respectent la réglementation routière colombienne et contribue à éviter les amendes et les problèmes juridiques.

## Que renvoie l'API ?

Lors d'une consultation avec la plaque et le document du propriétaire, l'API renvoie :

-   **Statut du SOAT** : validité, numéro de police, assureur, dates d'émission et d'expiration.
-   **Statut du RTM** : validité, numéro de certificat, centre de diagnostic, dates d'émission et d'expiration.
-   **Détails du véhicule** : marque, ligne, modèle, couleur et statut d'immatriculation.
-   **Vérification du propriétaire** : confirmation du numéro du document associé au véhicule.

## Cas d'usage

L'API de consultation SOAT et RTM du RUNT est largement utilisée par :

-   **Compagnies d'assurance** : pour vérifier la couverture en cours avant d'émettre de nouvelles polices ou de traiter des sinistres.
-   **Gestion de flotte** : pour surveiller automatiquement les dates d'expiration et planifier les renouvellements.
-   **Applications de VTC** : pour s'assurer que les véhicules des chauffeurs sont en règle pour circuler.
-   **Autorités routières** : pour automatiser les contrôles de conformité et leur application.

## Conformité et qualité des données

### Conformité, disponibilité et exactitude

L'API se connecte directement à des sources officielles telles que le RUNT, ce qui garantit :

-   Des informations vérifiées et à jour.
-   Haute disponibilité et temps de réponse optimaux.
-   Conformité réglementaire avec le code de la route.

### Informations techniques complémentaires

-   **Méthode** : GET
-   **Format de réponse** : JSON
-   **Fréquence de mise à jour** : temps réel
-   **Source officielle** : RUNT Colombie
-   **Couverture** : nationale

## À propos de Verifik

Verifik est une plateforme de vérification d'identité et de conformité qui connecte les entreprises aux sources officielles de données en Amérique latine.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- Paramètres de requête : `documentType`, `documentNumber`, `plate`
