# Validation du permis de conduire au RUNT

> Accédez aux données officielles du permis de conduire colombien : statut, catégories et dates d'expiration.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/drivers-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/conductor`

Accédez aux données officielles du permis de conduire colombien : statut, catégories et dates d'expiration.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées: CC, CE, PPT, PA, NIT. Values: `CC`, `CE`, `PPT`, `PA`, `NIT`. |
| `documentNumber` | `string` | Yes | — | Numéro de document du conducteur, sans espaces ni points. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "ANSVpayments": [],
    "aptitudeCertificates": [
      {
        "categoria": "B1",
        "descripcionTramite": "Trámite expedición licencia conducción",
        "estadoDocumento": "UTILIZADO",
        "fechaExpedicion": "16/09/2024",
        "fechaSolicitud": "16/09/2024",
        "fechaVencimiento": "16/09/4759",
        "idPersona": "22526545",
        "nombreCea": "CENTRO DE ENSEÑANZA AUTOMOVILISTICA EDWCAR AUTOPISTA NORTE ",
        "tipoCertificado": "CERTIFICADO CONDUCTOR"
      }
    ],
    "citizenStatus": "ACTIVA",
    "consultationDateTime": "2025-10-10T19:29:01.599Z",
    "documentNumber": "63535709",
    "documentType": "CC",
    "driverStatus": "ACTIVO",
    "fullName": "ARLETH PATRICIA RUEDA CORREA",
    "identityValidationAttempts": {
      "estadoUsuario": "ACTIVO",
      "fechaDesbloqueo": null,
      "validaciones": []
    },
    "identityValidationRequests": {
      "estadoUsuario": "ACTIVO",
      "fechaDesbloqueo": null,
      "validaciones": []
    },
    "infractions": {
      "nroPazYSalvo": "840377030067",
      "tieneMultas": "NO"
    },
    "inscriptionDate": "27/01/2023",
    "inscriptionNumber": "22526545",
    "licenses": [
      {
        "authorityTransit": null,
        "category": "B1",
        "dueDate": "19/09/2034",
        "endDateSuspension": null,
        "examExpirationDate": null,
        "expeditionDate": "19/09/2024",
        "licenceNumber": "63535709",
        "otExpide": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
        "resolutionNumber": null,
        "restrictions": null,
        "startDateSuspension": null,
        "status": "ACTIVA",
        "substratum": "63535709"
      }
    ],
    "medicalCertificates": [],
    "requests": [
      {
        "descripcionTipoValidacion": null,
        "descripcionValidacion": null,
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
        "estadoSolicitud": "AUTORIZADA",
        "estadoTramite": "APROBADO",
        "fechaSolicitud": "19/09/2024",
        "identificador": "C 63535709",
        "nombreTramite": "Trámite expedición licencia conducción",
        "numeroSolicitud": "249765412",
        "registro": "RNC",
        "tramitesRealizados": "29"
      },
      {
        "descripcionTipoValidacion": null,
        "descripcionValidacion": null,
        "entidad": "CENTRO DE ENSEÑANZA AUTOMOVILISTICA EDWCAR AUTOPISTA NORTE ",
        "estadoSolicitud": "AUTORIZADA",
        "estadoTramite": "APROBADO",
        "fechaSolicitud": "16/09/2024",
        "identificador": "C 63535709",
        "nombreTramite": "TRÁMITE CERTIFICADO APTITUD EN CONDUCCIÓN",
        "numeroSolicitud": "249498842",
        "registro": "RNC",
        "tramitesRealizados": "35"
      },
      {
        "descripcionTipoValidacion": null,
        "descripcionValidacion": null,
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
        "estadoSolicitud": "AUTORIZADA",
        "estadoTramite": "APROBADO",
        "fechaSolicitud": "02/09/2024",
        "identificador": "FNQ366",
        "nombreTramite": "TRÁMITE LEVANTAMIENTO ALERTA",
        "numeroSolicitud": "248089667",
        "registro": "RNA",
        "tramitesRealizados": "26"
      },
      {
        "descripcionTipoValidacion": null,
        "descripcionValidacion": null,
        "entidad": "CENTRO DE RECONOCIMIENTO DE CONDUCTORES CERTIPASE SAS",
        "estadoSolicitud": "APROBADA",
        "estadoTramite": "APROBADO",
        "fechaSolicitud": "08/08/2024",
        "identificador": "C 63535709",
        "nombreTramite": "Tramite certificado aptitud fisica mental motriz",
        "numeroSolicitud": "245823594",
        "registro": "RNC",
        "tramitesRealizados": "38"
      },
      {
        "descripcionTipoValidacion": null,
        "descripcionValidacion": null,
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
        "estadoSolicitud": "REGISTRADA",
        "estadoTramite": "SOLICITADO",
        "fechaSolicitud": "29/03/2023",
        "identificador": "FNQ366",
        "nombreTramite": "TRÁMITE INSCRIPCIÓN ALERTA",
        "numeroSolicitud": "207145814",
        "registro": "RNA",
        "tramitesRealizados": "11"
      }
    ],
    "sicovRequests": [],
    "totalLicenses": "1",
    "transitTaxes": {},
    "firstName": "ARLETH PATRICIA",
    "lastName": "RUEDA CORREA",
    "arrayName": [
      "ARLETH",
      "PATRICIA",
      "RUEDA",
      "CORREA"
    ]
  },
  "signature": {
    "dateTime": "October 10, 2025 7:29 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "3R2V0"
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
  "message": "missing documentType. missing documentNumber"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PPT, PA, NIT]"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

L'API de validation de permis de conduire de Verifik permet de consulter les informations officielles du Registro Único Nacional de Tránsito (RUNT) de Colombie à partir du numéro de document du conducteur.

Cette intégration est essentielle pour les sociétés de transport, les agences de location de voitures, les assureurs et les plateformes logistiques qui doivent vérifier la situation légale et l'aptitude des conducteurs avant une embauche ou l'autorisation d'utiliser un véhicule.

## Que renvoie l'API ?

Lors d'une requête par numéro de document, l'API renvoie des données à jour provenant directement du RUNT, notamment :

-   Nom complet du conducteur et informations du document
-   Statut du permis (actif, suspendu, annulé)
-   Catégories de permis (par exemple, B1, C1, A2)
-   Dates d'expiration de chaque catégorie
-   Statut du certificat médical et d'aptitude
-   Historique des amendes et infractions routières (SIMIT/RUNT)

Ces données permettent de vérifier la capacité et la situation légale du conducteur pour conduire des véhicules.

## Cas d'usage

L'API de consultation des permis de conduire du RUNT est utilisée dans de nombreux secteurs :

-   **Transport et logistique** : pour vérifier l'aptitude des conducteurs et la validité du permis lors du recrutement.
-   **Agences de location de voitures** : pour s'assurer que les clients ont un permis valide avant de remettre un véhicule.
-   **Compagnies d'assurance** : pour l'évaluation des risques et l'émission de polices selon l'historique du conducteur.
-   **Livraison à la demande et VTC** : pour valider en temps réel les titres des travailleurs indépendants.

## Conformité et qualité des données

### Conformité, disponibilité et exactitude

L'API se connecte directement à des sources officielles telles que le RUNT, ce qui garantit :

-   Des informations vérifiées et à jour.
-   Haute disponibilité et temps de réponse optimaux.
-   Conformité aux réglementations KYC et de transport.
-   Protection des données conformément à la loi 1581 de 2012.

### Informations techniques complémentaires

-   **Méthode** : GET
-   **Format de réponse** : JSON
-   **Fréquence de mise à jour** : temps réel, selon la source RUNT
-   **Source officielle** : Registro Único Nacional de Tránsito (RUNT), Colombie
-   **Couverture** : nationale
-   Les catégories de permis comprennent B1 (voitures), A2 (motos), C1 (camions), etc.
-   Le statut « ACTIVA » indique que le permis est actuellement valide.
-   Un même conducteur peut avoir plusieurs catégories de permis.

## À propos de Verifik

Verifik est une plateforme de vérification d'identité et de conformité qui connecte les entreprises aux sources officielles de données en Amérique latine.
Ses API automatisent les processus KYC, KYB, AML et de vérification d'antécédents, en réduisant le risque de fraude et en renforçant la confiance numérique.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/conductor
```

- Paramètres de requête : `documentType`, `documentNumber`
