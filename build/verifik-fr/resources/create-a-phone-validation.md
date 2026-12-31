# Créer une Phone Validation

> Créer une nouvelle demande de validation téléphonique
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-phone-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/phone-validations`

Une Phone Validation est une instance dans le système Verifik qui vous permet de traiter et de valider des numéros de téléphone lors des processus d'authentification et d'inscription. Ce processus garantit l'authenticité des numéros de téléphone des utilisateurs et fournit une vérification sécurisée via SMS ou WhatsApp.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | L'identifiant unique du projet où cette validation téléphonique sera utilisée. Example: `project_123456789`. |
| `validationMethod` | `String` | Yes | — | La méthode de validation, définie sur verificationCode ou manual. |
| `phone` | `String` | Yes | — | Le numéro de téléphone qui sera validé (les espaces seront automatiquement supprimés). Example: `1234567890`. |
| `countryCode` | `String` | Yes | — | L'indicatif du numéro de téléphone au format +XXX (ex. +507 pour le Panama). Example: `+1`. |
| `type` | `String` | Yes | — | Type de validation : validation, login, onboarding, ou oneTimeLink. |
| `expiresAt` | `String` | No | — | Date d'expiration optionnelle pour le code de validation. Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | URL optionnelle de redirection après validation. Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | URL de webhook optionnelle pour les notifications de validation. Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | URL optionnelle de vérification d'identité. |
| `requires2FA` | `Boolean` | No | — | Indicateur optionnel précisant si l'authentification à deux facteurs est requise. Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "phone": "1234567890",
  "countryCode": "+1",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": {
    "_id": "phone_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "sent",
    "countryCode": "+1",
    "phone": "1234567890",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 0,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### Erreur

```json
{
  "success": false,
  "error": "Invalid phone number",
  "code": "INVALID_PHONE"
}
```

> **CAUTION: Préférez les endpoints de création dédiés**
Pour les **OTP Smart Tools / autonomes** (sans projet), utilisez
[`POST /v2/phone-validations/manual`](/verifik-fr/resources/create-a-manual-phone-validation).

Pour les flux **Smart Enroll / App Registration**, utilisez
[`POST /v2/phone-validations/app-registration`](/verifik-fr/resources/phone-validations/create-an-app-registration-phone-validation).

Commencez par la [vue d'ensemble des Phone Validations](/verifik-fr/resources/phone-validations) si vous ne savez pas quel chemin utiliser.

#### `Content-Type`

**Type :** String
**Requis :** Requis
**Valeur :** `application/json`

#### `Authorization`

**Type :** String
**Requis :** Requis
**Valeur :** `Bearer {YOUR_ACCESS_TOKEN}`

### Valeurs de `validationMethod`

| Valeur              | Description                                                           |
| ------------------ | --------------------------------------------------------------------- |
| `verificationCode` | Envoie un mot de passe à usage unique (OTP) au numéro de téléphone pour vérification. |
| `manual`           | Processus de vérification manuelle sans OTP.                              |

### Valeurs de `type`

| Valeur        | Description                                                                                                                                                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `validation` | Validation générale du numéro de téléphone.                                                                                                                                                                                             |
| `login`      | Vérification téléphonique lors de la connexion utilisateur.                                                                                                                                                                                        |
| `onboarding` | Vérification téléphonique lors de l'inscription utilisateur. Pour l'onboarding, vous devez utiliser create-an-app-registration-phone-validation |

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/phone-validations
```

- Paramètres du corps : `project`, `validationMethod`, `phone`, `countryCode`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`
