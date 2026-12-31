# L'objet Email Validation

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/the-email-validation-object/
### Présentation

L'objet Email Validation représente le processus de vérification des adresses e-mail dans vos projets Verifik. Il contient toutes les informations nécessaires pour suivre et gérer les demandes de validation d'e-mail.

### Attributs

#### `client`

**Type :** string (identifiant de référence)
**Requis :** Facultatif

Compte client propriétaire de cette validation d'e-mail. Défini automatiquement à partir de votre jeton d'authentification.

#### `project`

**Type :** string (identifiant de référence)
**Requis :** Facultatif

Projet dans lequel cette validation d'e-mail est effectuée. Il s'agit du `_id` généré à la création du projet.

#### `projectFlow`

**Type :** string (identifiant de référence)
**Requis :** Requis

Flux de projet dans lequel cette validation d'e-mail est effectuée. Il s'agit du `_id` généré à la création du flux de projet.

#### `status`

**Type :** String
**Requis :** Requis

Statut actuel du processus de validation d'e-mail. Valeurs possibles :

* `"new"` - Demande de validation créée mais pas encore traitée (par défaut)
* `"sent"` - L'e-mail de vérification a été envoyé à l'utilisateur
* `"validated"` - Validation par e-mail terminée avec succès
* `"expired"` - Le code de validation a expiré
* `"failed"` - La validation a échoué ou a été rejetée

#### `email`

**Type :** String
**Requis :** Requis

Adresse e-mail à valider. Les espaces sont supprimés et l'adresse est convertie en minuscules automatiquement.

#### `type`

**Type :** String
**Requis :** Requis

Type de validation d'e-mail effectuée :

* `"validation"` - Vérification d'e-mail standard
* `"login"` - Vérification d'e-mail pour la connexion
* `"onboarding"` - Vérification d'e-mail pour l'inscription de nouveaux utilisateurs
* `"oneTimeLink"` - Vérification par lien d'accès à usage unique

#### `validationMethod`

**Type :** String
**Requis :** Requis

Méthode utilisée pour la validation d'e-mail :

* `"verificationCode"` - Code OTP envoyé par e-mail
* `"oneTimeLink"` - Lien à usage unique envoyé par e-mail

#### `verificationCode`

**Type :** String
**Requis :** Facultatif

Code OTP généré pour la vérification d'e-mail (présent uniquement lorsque `validationMethod` vaut `"verificationCode"`).

#### `expiresAt`

**Type :** Date
**Requis :** Facultatif

Date et heure d'expiration du code de validation.

#### `redirectUrl`

**Type :** String
**Requis :** Facultatif

URL de redirection après une validation réussie.

#### `webhookUrl`

**Type :** String
**Requis :** Facultatif

URL de webhook pour les notifications d'état de la validation.

#### `identityUrl`

**Type :** String
**Requis :** Facultatif

URL de vérification d'identité pour des étapes de vérification supplémentaires.

#### `requires2FA`

**Type :** Boolean
**Requis :** Facultatif

Indicateur précisant si l'authentification à deux facteurs est requise.

#### `ipAddress`

**Type :** String
**Requis :** Facultatif

Adresse IP de l'utilisateur qui effectue la validation.

#### `attempts`

**Type :** Number
**Requis :** Facultatif

Nombre de tentatives de validation effectuées.

#### `maxAttempts`

**Type :** Number
**Requis :** Facultatif

Nombre maximal de tentatives de validation autorisées.

#### `createdAt`

**Type :** Date
**Requis :** Requis

Horodatage de création de la validation d'e-mail.

#### `updatedAt`

**Type :** Date
**Requis :** Requis

Horodatage de la dernière mise à jour de la validation d'e-mail.

#### `validatedAt`

**Type :** Date
**Requis :** Facultatif

Horodatage auquel la validation d'e-mail a été terminée avec succès.

### Exemple d'objet

```json
{
  "_id": "email_validation_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "status": "validated",
  "email": "user@example.com",
  "type": "validation",
  "validationMethod": "verificationCode",
  "verificationCode": "123456",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "attempts": 1,
  "maxAttempts": 3,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "validatedAt": "2024-01-15T10:32:00Z"
}
```
