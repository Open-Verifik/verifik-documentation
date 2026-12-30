# Créer une validation biométrique de connexion

> Créez une validation biométrique destinée au flux de connexion à l'application
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-login`

Créez une validation biométrique destinée au flux de connexion à l'application

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | L'identifiant unique du projet dans lequel cette validation biométrique sera utilisée. Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | L'identifiant unique de la configuration du flux de projet. Example: `507f1f77bcf86cd799439015`. |
| `identifier` | `string` | Yes | — | Un identifiant unique de l'utilisateur ou de la session (par exemple, e-mail, téléphone ou ID personnalisé). Example: `user@example.com`. |
| `type` | `string` | Yes | — | Doit valoir login pour cet endpoint. |
| `expiresAt` | `string` | No | — | Date d'expiration facultative de la session de validation. Example: `2024-12-31T23:59:59.000Z`. |
| `redirectUrl` | `string` | No | — | URL de redirection facultative après la validation. Example: `https://yourapp.com/success`. |
| `webhookUrl` | `string` | No | — | URL de webhook facultative pour les notifications de validation. Example: `https://yourapp.com/webhook`. |
| `requires2FA` | `boolean` | No | — | Indicateur facultatif précisant si l'authentification à deux facteurs est requise. Example: `false`. |
| `ipAddress` | `string` | No | — | Adresse IP facultative de l'utilisateur. Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | — | Indicateur facultatif pour envoyer le lien de validation par e-mail. Example: `true`. |
| `email` | `string` | No | — | Adresse e-mail à laquelle envoyer le lien de validation (requise si sendViaEmail vaut true). Example: `user@example.com`. |
| `language` | `string` | No | `s` | Langue des modèles d'e-mail (en/es). Par défaut : "en". |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "identifier": "user@example.com",
  "type": "login",
  "expiresAt": "2024-12-31T23:59:59.000Z",
  "redirectUrl": "https://yourapp.com/success",
  "webhookUrl": "https://yourapp.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "livenessSession": {
      "_id": "674de8df21c72be3cc42b8a7",
      "identifier": "user@example.com",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "active",
      "expiresAt": "2024-12-02T17:15:35.000Z",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "biometricValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "new",
      "livenessSession": "674de8df21c72be3cc42b8a7",
      "type": "login",
      "url": "https://access.verifik.co/sign-in/507f1f77bcf86cd799439011?type=liveness",
      "assignedCollection": "507f1f77bcf86cd799439016",
      "collectionCode": "col_12345",
      "redirectUrl": null,
      "webhook": null,
      "requires2FA": false,
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 403

```json
{
  "code": "token_not_right",
  "message": "403:token_not_right"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project"
}
```

#### 404

```json
{
  "code": "Project_not_found_or_featured_disabled",
  "message": "404:Project_not_found_or_featured_disabled"
}
```

### Présentation

Une validation biométrique est une instance du système Verifik qui permet de traiter et de valider l'identité des utilisateurs par reconnaissance faciale et détection de vivacité pendant la connexion. Cet endpoint est spécialement conçu pour les utilisateurs en cours de flux de connexion à l'application.

### Fonctionnalités

- **Validation propre à la connexion** : conçue spécialement pour les flux de validation biométrique de connexion à l'application
- **Détection de vivacité** : reconnaissance faciale avancée avec technologie anti-usurpation
- **Sessions sécurisées** : création automatique de sessions de vivacité sécurisées avec expiration
- **Plusieurs langages de programmation** : prise en charge de JavaScript, Python, PHP et Swift
- **Intégration e-mail** : notifications par e-mail facultatives avec liens de validation
- **Prise en charge des webhooks** : notifications en temps réel des événements de validation
- **Modèles multilingues** : modèles d'e-mail disponibles en anglais et en espagnol
- **Fonctions de sécurité** : suivi de l'adresse IP et prise en charge de la 2FA

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations/app-login
```

- Paramètres du corps : `project`, `projectFlow`, `identifier`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`, `sendViaEmail`, `email`, `language`
