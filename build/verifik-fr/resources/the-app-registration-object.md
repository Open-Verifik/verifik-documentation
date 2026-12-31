# L'objet App Registration

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/the-app-registration-object/
### Présentation

L'objet App Registration représente les processus d'inscription des utilisateurs dans vos projets Verifik. Il contient toutes les informations nécessaires pour suivre et gérer les demandes d'inscription et les processus de validation associés.

### Attributs

#### `client`
**Type :** string (identifiant de référence)
**Requis :** Oui

Client associé à cette inscription.

#### `project`
**Type :** string (identifiant de référence)
**Requis :** Oui

Projet auquel appartient cette inscription.

#### `projectFlow`
**Type :** string (identifiant de référence)
**Requis :** Oui

Configuration de flux propre à cette inscription.

#### `smartLink`
**Type :** String
**Requis :** Non

Référence à un **OneTimeLink** (`link.verifik.co`) lorsque l'inscription a été créée via ce produit. Il ne s'agit **pas** de l'URL de reprise du SmartEnroll hébergé. Pour reprendre une session `/verify/{projectId}` incomplète, appelez [Renvoyer un lien d'inscription d'application](/verifik-fr/resources/app-registrations/resend-an-app-registration-link).

#### `status`
**Type :** String
**Requis :** Oui

Statut actuel du processus d'inscription. Valeurs possibles :
* `STARTED` - Demande d'inscription créée mais pas encore traitée
* `ONGOING` - L'inscription est en cours
* `COMPLETED` - Inscription terminée avec succès
* `COMPLETED_WITHOUT_KYC` - Inscription terminée sans vérification KYC
* `FAILED` - Échec de l'inscription
* `NEEDS_MANUAL_VERIFICATION` - L'inscription nécessite un examen manuel
* `EXPIRED` - La session d'inscription a expiré

#### `email`
**Type :** String
**Requis :** Non

L'adresse e-mail de l'utilisateur à inscrire. `email` ou `phone` est requis.

#### `phone`
**Type :** String
**Requis :** Non

Numéro de téléphone de l'utilisateur à inscrire. `email` ou `phone` est requis.

#### `countryCode`
**Type :** String
**Requis :** Non

Indicatif de pays associé au numéro de téléphone. Requis si `phone` est fourni. Format : `+123`

#### `fullName`
**Type :** String
**Requis :** Non

Nom complet de la personne inscrite. Vous pouvez aussi utiliser `firstName` et `lastName` à la place.

#### `firstName`
**Type :** String
**Requis :** Non

Le prénom de la personne à inscrire.

#### `lastName`
**Type :** String
**Requis :** Non

Le nom de famille de la personne à inscrire.

#### `language`
**Type :** String
**Requis :** Non

Langue utilisée pour l'OTP et les e-mails liés à cette inscription (valeurs courantes : `en`, `es` ; le backend prend aussi en charge `fr`, `br`, `ja`, etc.). Le SDK SmartEnroll hébergé la définit d'après la langue active de l'interface de la personne inscrite. Modifier un onglet de langue dans l'éditeur de modèles d'e-mail du flux de projet enregistre seulement les textes personnalisés de cette langue ; cela ne change pas la langue d'envoi. Par défaut : `"en"`.

#### `currentStep`
**Type :** String
**Requis :** Oui

Étape actuelle du processus d'inscription.

#### `informationValidation`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet Information Validation si des informations de base ont été collectées.

#### `emailValidation`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet Email Validation si une validation d'e-mail a été effectuée.

#### `phoneValidation`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet Phone Validation si une validation de téléphone a été effectuée.

#### `biometricValidation`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet Biometric Validation si une validation biométrique a été effectuée.

#### `documentValidation`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet Document Validation si une validation de document a été effectuée.

#### `person`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet Person créé lors de la validation biométrique.

#### `assignedCollection`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à la Collection affectée au stockage des données biométriques.

#### `zelfKey`
**Type :** Object ou null
**Requis :** Non

Renseigné lorsque le **HumanID (`humanAuthn`)** unifié est activé sur le `ProjectFlow`. Contient les métadonnées de l'identifiant HumanID généré (`enabled`, `mode`, `outputFormat`, `storageProvider` `"ipfs" | "cloud" | "none"`, ainsi que l'URI de preuve ou la référence du QR). Également inclus dans la charge utile du webhook `onboarding_app_registration_completed`.

#### `manualReviewLog`
**Type :** tableau d'Object
**Requis :** Non

Piste d'audit immuable des décisions de vérification manuelle prises par le personnel et des changements de statut `adminOverride` (ID du réviseur, statut précédent, nouveau statut, motif ou note, et horodatage).

#### `createdAt`
**Type :** Date
**Requis :** Oui

Horodatage de création de l'inscription d'application.

#### `updatedAt`
**Type :** Date
**Requis :** Oui

Horodatage de la dernière mise à jour de l'inscription d'application.

### Exemple d'objet

```json
{
  "_id": "app_registration_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "smartLink": "smart_link_123456789",
  "status": "COMPLETED",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "emailValidation": "email_validation_123456789",
  "phoneValidation": "phone_validation_123456789",
  "biometricValidation": "biometric_validation_123456789",
  "documentValidation": "document_validation_123456789",
  "zelfKey": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "storageProvider": "cloud"
  },
  "manualReviewLog": [],
  "ipAddress": "192.168.1.1",
  "userAgent": "Mozilla/5.0...",
  "expiresAt": "2024-01-15T11:30:00Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
