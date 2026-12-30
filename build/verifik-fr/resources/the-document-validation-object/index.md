# L'objet Document Validation

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/the-document-validation-object/
### Présentation

L'objet Document Validation représente le processus de vérification des documents dans vos projets Verifik. Il contient toutes les informations nécessaires pour suivre et gérer les demandes de vérification de documents, y compris la numérisation, le traitement OCR et les résultats de validation.

### Attributs

#### `appRegistration`

Type : string (identifiant de référence)
Requis : non

Référence à l'objet AppRegistration associé à cette validation de document.

#### `client`

Type : string (identifiant de référence)
Requis : non

Référence à l'objet Client associé à cette validation de document.

#### `project`

Type : string (identifiant de référence)
Requis : non

Référence à l'objet Project associé à cette validation de document.

#### `projectFlow`

Type : string (identifiant de référence)
Requis : non

Référence à l'objet ProjectFlow associé à cette validation de document.

#### `status`

Type : String
Requis : oui

Statut actuel du processus de validation de document. Valeurs possibles :

* `"new"` - Demande de validation créée mais pas encore traitée (par défaut)
* `"pending"` - Le document est en cours de traitement
* `"completed"` - Validation du document terminée avec succès
* `"failed"` - Échec de la validation du document
* `"expired"` - La session de validation a expiré

#### `documentType`

Type : String
Requis : oui

Type de document validé :

* `"id"` - Carte d'identité nationale
* `"passport"` - Passeport
* `"driver_license"` - Permis de conduire
* `"other"` - Autre type de document

#### `country`

Type : String
Requis : oui

Code du pays où le document a été délivré (par ex. "US", "CO", "MX").

#### `documentData`

Type: Object
Requis : non

Contient les données extraites du document :

* `firstName` - Prénom figurant sur le document
* `lastName` - Nom de famille figurant sur le document
* `middleName` - Deuxième prénom figurant sur le document
* `documentNumber` - Numéro du document
* `birthDate` - Date de naissance
* `expirationDate` - Date d'expiration du document
* `issueDate` - Date de délivrance du document
* `gender` - Sexe
* `nationality` - Nationalité

#### `ocrResults`

Type: Object
Requis : non

Contient les résultats du traitement OCR :

* `confidence` - Score de confiance de l'OCR
* `rawText` - Texte brut extrait
* `fields` - Résultats de l'extraction structurée des champs

#### `validationResults`

Type: Object
Requis : non

Contient les résultats de validation :

* `documentAuthenticity` - Résultat du contrôle d'authenticité du document
* `dataConsistency` - Résultat du contrôle de cohérence des données
* `livenessDetection` - Résultat de la détection de vivacité
* `antiSpoofing` - Résultat de la détection d'usurpation

#### `images`

Type: Object
Requis : non

Contient les images du document :

* `frontImage` - Image du recto (base64)
* `backImage` - Image du verso (base64)
* `selfieImage` - Selfie servant à la comparaison

#### `riskScore`

Type : Number
Requis : non

Score d'évaluation du risque de la validation.

#### `age`

Type : String
Requis : non

Âge calculé à partir de la date de naissance.

#### `backUrl`

Type : String
Requis : non

URL de redirection vers la page précédente après la validation.

#### `frontUrl`

Type : String
Requis : non

URL de redirection vers le front après la validation.

#### `documentLiveness`

Type: string (reference id) | Object
Requis : non

Référence (ou objet récapitulatif développé) vers l'enregistrement [`DocumentLiveness`](/verifik-fr/resources/the-document-liveness-object) lié, créé automatiquement à l'étape 2 de SmartEnroll (`projectFlow.documents.documentLiveness.enabled`) ou rattaché par une nouvelle analyse SmartScan (`POST /v2/document-liveness` avec `documentValidationId`). Comprend `isLive`, `aggregatedScore`, les probabilités par pipeline, `decisionConfidence` et, en option, `forensicAnalysis`.

#### `manualReviewLog`

Type: Array of Object
Requis : non

Historique d'audit des vérifications manuelles de documents et des examens manuels de noms (`PUT /v2/document-validations/:id/manual-verification` et `PUT /v2/document-validations/:id/manual-name-review`), indiquant le réviseur, `namesMatch`, `note` et `reviewedAt`.

#### `createdAt`

Type : Date
Requis : oui

Horodatage de création de la validation de document.

#### `updatedAt`

Type : Date
Requis : oui

Horodatage de la dernière mise à jour de la validation de document.

#### `completedAt`

Type : Date
Requis : non

Horodatage auquel la validation de document a été terminée avec succès.

### Exemple d'objet

```json
{
  "_id": "document_validation_123456789",
  "appRegistration": "reg_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "status": "VALIDATED",
  "documentType": "CC",
  "country": "CO",
  "documentData": {
    "firstName": "John",
    "lastName": "Doe",
    "middleName": "Michael",
    "documentNumber": "123456789",
    "birthDate": "1990-01-15",
    "expirationDate": "2030-01-15",
    "issueDate": "2020-01-15",
    "gender": "M",
    "nationality": "CO"
  },
  "ocrResults": {
    "confidence": 0.95,
    "rawText": "REPUBLICA DE COLOMBIA...",
    "fields": {
      "firstName": "John",
      "lastName": "Doe"
    }
  },
  "documentLiveness": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.8921,
    "screenReplayScore": 0.9412
  },
  "manualReviewLog": [],
  "riskScore": 0.05,
  "age": "34",
  "createdAt": "2026-10-30T10:30:00Z",
  "updatedAt": "2026-10-30T10:32:00Z",
  "completedAt": "2026-10-30T10:32:00Z"
}
```

### Fonctionnalités

- **Identification unique** : chaque validation possède un ID unique de référence
- **États multiples** : prise en charge des différents états du processus de validation
- **Types de documents** : pièces d'identité, passeports, permis de conduire et autres
- **Données extraites** : informations complètes extraites du document
- **Traitement OCR** : résultats de la reconnaissance optique de caractères
- **Résultats de validation** : vérification de l'authenticité et de la cohérence
- **Images** : recto, verso et selfie en base64
- **Évaluation du risque** : score de risque de la validation
- **Horodatages complets** : dates de création, de mise à jour et de fin
- **Informations de contexte** : données du client, du projet et du flux de projet
