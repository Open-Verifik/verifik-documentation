# RUNT- Validation de véhicules par plaque et numéro de pièce d'identité

> Validation véhicule RUNT par plaque et document du propriétaire uniquement.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/vehicle-by-plate-and-identification-card-only/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate`

Validation véhicule RUNT par plaque et document du propriétaire uniquement.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées: CC, CE, PA, NIT. Values: `CC`, `CE`, `PA`, `NIT`. |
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
    "informacionGeneral": {
      "noLicenciaTransito": "10021312347",
      "estadoDelVehiculo": "ACTIVO",
      "tipoServicio": "Particular",
      "claseVehiculo": "CAMIONETA",
      "marca": "MAZDA",
      "linea": "CX-30",
      "modelo": "2021",
      "color": "MACHINE GRAY",
      "noMotor": "PY402912330",
      "noChasis": "3MVDM2WLAML234946",
      "noVin": "3MVDM2WLAML234946",
      "cilidraje": "2488",
      "tipoCarroceria": "WAGON",
      "fechaMatricula": "17/10/2020",
      "tieneGravamenes": "NO",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
      "prendas": "NO",
      "clasificacion": "AUTOMOVIL",
      "tipoCombustible": "GASOLINA",
      "noPlaca": "ABC123",
      "puertas": "5"
    },
    "datosTecnicos": {
      "pesoBrutoVehicular": "1939",
      "noEjes": "2",
      "pasajerosSentados": "5"
    },
    "soat": [
      {
        "noPoliza": "355100023467200",
        "fechaExpedicion": "03/10/2023",
        "fechaVigencia": "17/10/2023",
        "fechaVencimiento": "16/10/2024",
        "entidadExpideSoat": "SEGUROS COMERCIALES BOLIVAR S.A",
        "estado": "VIGENTE",
        "tipoTarifa": "221"
      }
    ],
    "polizasResponsabilidadCivil": [],
    "tecnoMecanica": [
      {
        "vigente": "NO APLICA"
      }
    ],
    "solicitudes": [
      {
        "noSolicitud": "124539870",
        "fechaSolicitud": "17/10/2020",
        "estado": "AUTORIZADA",
        "tramitesRealizados": "Tramite matricula inicial",
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 14, 2024 2:23 PM"
  },
  "id": "DWTV2"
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
  "message": "missing documentType. missing documentNumber. missing plate"
}
```

L'API de validation de véhicules de Verifik vous permet de consulter les informations officielles enregistrées dans le Registro Único Nacional de Tránsito (RUNT) de Colombie, en utilisant le numéro de plaque du véhicule comme identifiant principal.

Cette intégration est idéale pour les entreprises des secteurs de l'automobile, de la finance, de l'assurance et de la mobilité qui doivent confirmer l'authenticité des données d'un véhicule avant d'approuver des transactions, d'émettre des polices d'assurance ou d'effectuer des procédures de contrôle et de conformité.

## Que renvoie l'API ?

Lors d'une consultation par plaque, l'API renvoie des données à jour provenant directement du RUNT, notamment :

-   Numéro de plaque du véhicule
-   Marque, ligne et modèle
-   Classe et type de service
-   Statut actuel (actif, annulé, en attente)
-   Date d'immatriculation
-   Organisme d'immatriculation
-   Informations de propriété et d'immatriculation
-   Assureur et type de polices (responsabilité civile contractuelle ou extracontractuelle, pas tous risques).

Ces données permettent de vérifier l'existence, la légalité et le statut opérationnel du véhicule consulté.

## Référence API

### Remarques

-   Le RUNT fournit des informations complètes sur les véhicules, notamment les spécifications techniques et le statut légal.
-   Le SOAT (Seguro Obligatorio de Accidentes de Tránsito) est l'assurance accidents obligatoire en Colombie.
-   Le statut « VIGENTE » indique une police d'assurance active et en cours de validité.
-   Le statut « ACTIVO » signifie que le véhicule est actuellement immatriculé et en circulation.

---

## Cas d'usage

L'API de consultation de véhicules RUNT par plaque est utilisée dans de nombreux secteurs :

-   **Assurances et sociétés financières** : pour vérifier les véhicules avant d'accorder des prêts ou d'émettre des polices.
-   **Entreprises de mobilité et de transport** : pour valider le statut légal et technique des véhicules associés.
-   **Places de marché de véhicules d'occasion** : pour confirmer les données d'immatriculation et prévenir la fraude.
-   **Organismes publics ou de réglementation** : pour effectuer des recoupements automatisés lors d'audits ou de contrôles.

## Conformité et qualité des données

### Conformité, disponibilité et exactitude

L'API se connecte directement à des sources officielles telles que le RUNT, ce qui garantit :

-   Des informations vérifiées et à jour.
-   Haute disponibilité et temps de réponse optimaux.
-   Conformité réglementaire avec les normes KYC, KYB et AML.
-   Protection des données conformément à la Ley 1581 de 2012 et à la réglementation de la Superintendencia de Transporte.

Verifik surveille en continu la disponibilité des sources et met à jour son service afin d'assurer la continuité opérationnelle et la fiabilité des données.

### Informations techniques complémentaires

-   **Méthode** : GET
-   **Format de réponse** : JSON
-   **Fréquence de mise à jour** : temps réel, selon la source RUNT
-   **Source officielle** : Registro Único Nacional de Tránsito (RUNT), Colombie
-   **Couverture** : nationale

## À propos de Verifik

Verifik est une plateforme de vérification d'identité et de conformité qui connecte les entreprises aux sources officielles de données en Amérique latine.
Ses solutions d'API automatisent les processus KYC, KYB, AML et de validation de véhicules, ce qui réduit le risque de fraude et renforce la confiance numérique.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate
```

- Paramètres de requête : `documentType`, `documentNumber`, `plate`
