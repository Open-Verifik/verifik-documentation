# L'objet Biometric Validation

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/the-biometric-validation-object/
### Présentation

L'objet Biometric Validation représente le processus de vérification de l'identité des utilisateurs à partir de données biométriques dans vos projets Verifik. Il contient toutes les informations nécessaires pour suivre et gérer les demandes de vérification biométrique, y compris la reconnaissance faciale et la détection de vivacité.

### Attributs

#### `client`
Type : string (identifiant de référence)
Required: Read-Only

Compte client propriétaire de cette validation biométrique. Défini automatiquement à partir de votre jeton d'authentification.

#### `project`
Type : string (identifiant de référence)
Requis : non

Projet dans lequel cette validation biométrique est effectuée. Il s'agit du `_id` généré à la création du projet.

#### `projectFlow`
Type : string (identifiant de référence)
Requis : oui

Flux de projet dans lequel cette validation biométrique est effectuée. Il s'agit du `_id` généré à la création du flux de projet.

#### `livenessSession`
Type : string (identifiant de référence)
Requis : non

Session de détection de vivacité associée à cette validation biométrique. Elle permet de suivre le processus de vérification de vivacité de l'utilisateur.

#### `appRegistration`
Type : string (identifiant de référence)
Requis : non

Inscription d'application liée à cette validation biométrique. Elle relie la validation à un processus d'inscription précis.

#### `status`
Type : String
Requis : oui

Statut actuel du processus de validation biométrique. Valeurs possibles :

* `"new"` - Demande de validation créée mais pas encore traitée (par défaut)
* `"pending"` - La validation est en cours
* `"completed"` - Validation biométrique terminée avec succès
* `"failed"` - Échec de la validation biométrique
* `"expired"` - La session de validation a expiré

#### `identifier`
Type : String
Requis : oui

Un identifiant unique de l'utilisateur ou de la session (par exemple, e-mail, téléphone ou ID personnalisé).

#### `type`
Type : String
Requis : oui

Type de validation biométrique effectuée :

* `"validation"` - Validation d'identité biométrique générale
* `"login"` - Vérification biométrique lors de l'authentification de l'utilisateur
* `"onboarding"` - Vérification biométrique lors de l'inscription de l'utilisateur

#### `expiresAt`
Type : Date
Requis : non

Date et heure d'expiration de la session de validation.

#### `redirectUrl`
Type : String
Requis : non

URL de redirection après une validation réussie.

#### `webhookUrl`
Type : String
Requis : non

URL de webhook pour les notifications d'état de la validation.

#### `requires2FA`
Type: Boolean
Requis : non

Indicateur précisant si l'authentification à deux facteurs est requise.

#### `ipAddress`
Type : String
Requis : non

Adresse IP de l'utilisateur qui effectue la validation.

#### `sendViaEmail`
Type: Boolean
Requis : non

Indicateur d'envoi du lien de validation par e-mail.

#### `email`
Type : String
Requis : non

Adresse e-mail à laquelle envoyer le lien de validation (requise si sendViaEmail vaut true).

#### `language`
Type : String
Requis : non

Langue des modèles d'e-mail (en/es). Par défaut : "en".

#### `biometricData`
Type: Object
Requis : non

Contient les données biométriques et les résultats de la vérification :

* `faceImage` - Image du visage encodée en base64
* `template` - Données du gabarit biométrique
* `quality` - Score de qualité de l'image
* `livenessScore` - Score de détection de vivacité

#### `verificationResults`
Type: Object
Requis : non

Contient les résultats de la vérification :

* `livenessDetection` - Résultat de la détection de vivacité
* `identityMatch` - Résultat de la correspondance d'identité
* `qualityScore` - Score de qualité global
* `antiSpoofing` - Résultat de la détection d'usurpation

#### `riskScore`
Type : Number
Requis : non

Score d'évaluation du risque de la validation.

#### `createdAt`
Type : Date
Requis : oui

Horodatage de création de la validation biométrique.

#### `updatedAt`
Type : Date
Requis : oui

Horodatage de la dernière mise à jour de la validation biométrique.

#### `completedAt`
Type : Date
Requis : non

Horodatage auquel la validation biométrique a été terminée avec succès.

### Exemple d'objet

```json
{
  "_id": "biometric_validation_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "livenessSession": "liveness_123456789",
  "appRegistration": "reg_123456789",
  "status": "completed",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
    "quality": "good",
    "livenessScore": 0.95
  },
  "verificationResults": {
    "livenessDetection": "passed",
    "identityMatch": "passed",
    "qualityScore": 0.95,
    "antiSpoofing": "passed"
  },
  "riskScore": 0.05,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
