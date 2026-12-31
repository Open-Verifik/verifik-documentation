# L'objet App Login

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/the-app-login-object/
### Présentation

L'objet App Login représente les sessions d'authentification des utilisateurs dans Verifik. Il suit les tentatives de connexion et les relie à des méthodes de validation précises (e-mail, téléphone ou biométrie).

### Attributs

#### `client`
**Type :** string (identifiant de référence)
**Requis :** Oui

ID du client associé à cette demande de connexion.

#### `name`
**Type :** String
**Requis :** Non

Nom facultatif de la session de connexion.

#### `status`
**Type :** String
**Requis :** Non

Statut de la demande de connexion (par exemple, pending, completed, failed).

#### `project`
**Type :** string (identifiant de référence)
**Requis :** Oui

ID du projet lié à cette demande de connexion.

#### `projectFlow`
**Type :** string (identifiant de référence)
**Requis :** Oui

ID du ProjectFlow qui définit la configuration du flux de cette connexion.

#### `type`
**Type :** String
**Requis :** Oui

Type de connexion tentée. Doit être l'une des valeurs suivantes :
* `email`
* `phone`
* `faceLiveness`

#### `emailValidation`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet EmailValidation en cas de connexion par e-mail.

#### `phoneValidation`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet PhoneValidation en cas de connexion par téléphone.

#### `biometricValidation`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet BiometricValidation en cas de connexion biométrique.

#### `face`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet IdentityImage, utilisé pour la reconnaissance faciale ou les contrôles de vivacité.

#### `accessControlLog`
**Type :** string (identifiant de référence)
**Requis :** Non

Référence à l'objet AccessControlLog, qui consigne les actions de contrôle d'accès liées à cette connexion.

### Exemple d'objet

```json
{
  "_id": "66e464acbad79f3a380d408f",
  "client": "5f43a1b5e4b0d51d5b6f3e57",
  "name": "Login for Project A",
  "status": "completed",
  "project": "5f43a1b5e4b0d51d5b6f3e58",
  "projectFlow": "5f43a1b5e4b0d51d5b6f3e59",
  "type": "email",
  "emailValidation": "5f43a1b5e4b0d51d5b6f3e60",
  "phoneValidation": null,
  "biometricValidation": null,
  "face": null,
  "accessControlLog": "5f43a1b5e4b0d51d5b6f3e61",
  "createdAt": "2024-09-13T16:13:32.942Z",
  "updatedAt": "2024-09-13T16:13:32.942Z"
}
```
