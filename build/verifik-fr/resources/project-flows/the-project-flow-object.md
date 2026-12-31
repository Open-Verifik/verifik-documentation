# L'objet Project Flow

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/project-flows/the-project-flow-object/
### Présentation

L'objet Project Flow représente les configurations de flux des projets dans Verifik. Les flux de projet définissent les différentes données que Verifik utilise pour effectuer des validations à l'aide de technologies sans mot de passe et de détection de vivacité.

### Attributs

#### `project`
**Type :** string (identifiant de référence)
**Requis :** Oui

Le projet correspond au `_id` généré lorsqu'un projet est correctement créé.

#### `type`
**Type :** String
**Requis :** Oui

Le type détermine le service que vous souhaitez générer dans ce flux de projet. Valeurs possibles :
* `"login"` - Permet aux utilisateurs existants d'accéder à votre système
* `"onboarding"` - Permet aux nouveaux utilisateurs de s'inscrire et de créer un compte

#### `status`
**Type :** String
**Requis :** Oui

Statut actuel du flux de projet. Valeurs possibles :
* `"draft"` - Le flux de projet est à l'état de brouillon
* `"active"` - Le flux de projet est actif et utilisable
* `"paused"` - Le flux de projet est en pause

Seuls les projets "active" peuvent être utilisés.

#### `version`
**Type :** Number
**Requis :** Non

Numéro de version du flux de projet. Par défaut : 1.

#### `name`
**Type :** String
**Requis :** Oui

Nom du flux de projet, à des fins d'identification.

#### `description`
**Type :** String
**Requis :** Non

Description du flux de projet et de son objectif.

#### `configuration`
**Type :** Object
**Requis :** Oui

Objet de configuration contenant les paramètres propres au flux :
* `emailVerification` - Paramètres de vérification d'e-mail
* `phoneVerification` - Paramètres de vérification de téléphone
* `biometricVerification` - Paramètres de vérification biométrique
* `documentVerification` - Paramètres de vérification de document
* `securityThresholds` - Paramètres des seuils de sécurité
* `searchModes` - Configuration des modes de recherche

#### `steps`
**Type :** Array
**Requis :** Oui

Tableau des étapes qui définissent la séquence du flux :
* `stepType` - Type d'étape (par ex. "email", "phone", "biometric", "document")
* `order` - Ordre de l'étape dans le flux
* `required` - Indique si l'étape est requise
* `config` - Configuration propre à l'étape

#### `client`
**Type :** string (identifiant de référence)
**Requis :** Oui

Référence au client propriétaire de ce flux de projet.

#### `createdAt`
**Type :** Date
**Requis :** Oui

Horodatage de création du flux de projet.

#### `updatedAt`
**Type :** Date
**Requis :** Oui

Horodatage de la dernière mise à jour du flux de projet.

#### `documents`
**Type :** Object
**Requis :** Non

Paramètres de capture et de vérification des documents, dont `attemptLimit`, `verificationMethods`, `documentTypes`, `informationVerification`, `criminalHistoryVerification`, `screening`, `colombianBarcodeValidation` et **`documentLiveness`** (`{ enabled, validateScreenReplay, validatePrintedCopy, validatePortraitSubstitution, validateDigitalManipulation, screenReplayCalibration, printedCopyCalibration, portraitSubstitutionCalibration, digitalManipulationCalibration, includeForensicReport, saveImage }`).

#### `liveness`
**Type :** Object
**Requis :** Non

Paramètres de vivacité biométrique : `attemptLimit` (`1`–`5`), `minScore` (`0.52`–`0.9`), `searchMinScore` (`0.7`–`0.95`), `searchMode` (`"FAST" | "ACCURATE"`) et **`kycType`** (détermine le choix entre le KYC biométrique standard et la capture biométrique HumanID unifiée).

#### `humanAuthn`
**Type :** Object
**Requis :** Non

Configuration unifiée **HumanID (HumanAuthn)** intégrée aux flux SmartEnroll :
* `enabled` (`Boolean`) — Active l'émission d'un identifiant HumanID à divulgation nulle à la fin de l'inscription.
* `mode` (`String`) — Mode d'identifiant (par exemple, `"human_id"`, `"zk_face_proof"`).
* `outputFormat` (`String`) — Format de sortie (par exemple, `"qr_code"`, `"raw"`).
* `tolerance` (`String`) — Tolérance de déchiffrement biométrique (`"REGULAR"`, `"SOFT"`, `"HARD"`).
* `publicDataKeys` (`String[]`) : champs non sensibles intégrés à l'artefact HumanID sous forme de métadonnées publiques.
* `livenessAtCreation` (`Boolean`) : impose une détection de vivacité biométrique avant de générer l'identifiant HumanID.

#### `storage`
**Type :** Object
**Requis :** Non

Système de stockage des identifiants HumanID générés :
* `provider` (`"ipfs" | "cloud" | "none"`) : conserve la preuve chiffrée sur IPFS (`"ipfs"`) ou dans le stockage cloud géré par Verifik (`"cloud"`), ou la renvoie de façon éphémère sans la stocker (`"none"`).

#### `onboardingSettings`
**Type :** Object
**Requis :** Non

Comportement de l'expérience d'onboarding hébergée, options d'omission du KYC, liens de reprise et préférences de redirection en fin de parcours.

#### `emailTemplates`
**Type :** Object (table indexée par code de langue)
**Requis :** Non

Textes personnalisés des e-mails OTP pour chaque langue (par exemple `en`, `es`). Chaque entrée peut comporter des champs comme `subject`, `message` et `greeting`. Modifier une langue dans l'éditeur de modèles d'e-mail du tableau de bord enregistre les textes sous cette clé ; cela ne définit **pas** de langue d'envoi par défaut. Les e-mails OTP réels utilisent la `language` de la demande d'inscription ou de validation d'e-mail (le SDK hébergé envoie la langue de l'interface de la personne inscrite). L'aperçu et **Envoyer un test** utilisent la langue sélectionnée dans l'éditeur.

#### `emailTemplateDesign`
**Type :** String
**Requis :** Non

Variante de mise en page de l'e-mail OTP (par exemple `standard` ou `custom`). Elle détermine l'affichage des champs du modèle ; la langue dépend toujours de la valeur `language` de la requête.

### Exemple d'objet

```json
{
  "_id": "project_flow_123456789",
  "project": "project_123456789",
  "type": "onboarding",
  "status": "active",
  "version": 3,
  "name": "Complete Onboarding Flow",
  "description": "Full onboarding flow with email, phone, and biometric verification",
  "configuration": {
    "emailVerification": {
      "enabled": true,
      "required": true,
      "method": "verificationCode"
    },
    "phoneVerification": {
      "enabled": true,
      "required": true,
      "method": "sms",
      "countryCode": "+1"
    },
    "biometricVerification": {
      "enabled": true,
      "required": true,
      "livenessDetection": true,
      "antiSpoofing": true
    },
    "documentVerification": {
      "enabled": true,
      "required": true,
      "documentTypes": ["id", "passport", "driver_license"]
    },
    "securityThresholds": {
      "livenessScore": 0.8,
      "biometricScore": 0.85,
      "documentScore": 0.9
    }
  },
  "steps": [
    {
      "stepType": "email",
      "order": 1,
      "required": true,
      "config": {
        "verificationMethod": "verificationCode"
      }
    },
    {
      "stepType": "phone",
      "order": 2,
      "required": true,
      "config": {
        "verificationMethod": "sms"
      }
    },
    {
      "stepType": "biometric",
      "order": 3,
      "required": true,
      "config": {
        "livenessDetection": true
      }
    },
    {
      "stepType": "document",
      "order": 4,
      "required": true,
      "config": {
        "documentTypes": ["id", "passport"]
      }
    }
  ],
  "documents": {
    "attemptLimit": 3,
    "documentLiveness": {
      "enabled": true,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayCalibration": "REGULAR",
      "includeForensicReport": true
    }
  },
  "liveness": {
    "attemptLimit": 3,
    "minScore": 0.7,
    "kycType": "standard"
  },
  "humanAuthn": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "tolerance": "REGULAR",
    "publicDataKeys": ["documentType", "country"],
    "livenessAtCreation": true
  },
  "storage": {
    "provider": "cloud"
  },
  "onboardingSettings": {
    "allowResume": true
  },
  "client": "client_123456789",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
