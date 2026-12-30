# Créer une validation d'e-mail

> Créer une nouvelle demande de validation d'e-mail
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations`

Une validation d'e-mail est une instance du système Verifik qui vous permet de traiter et de valider des adresses e-mail lors de l'authentification et de l'inscription. Ce processus garantit l'authenticité des adresses e-mail des utilisateurs et assure une vérification sécurisée par envoi d'e-mail.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | Identifiant unique du projet dans lequel cette validation d'e-mail sera utilisée. Example: `project_123456789`. |
| `validationMethod` | `String` | Yes | — | Méthode de validation, définie sur verificationCode ou oneTimeLink. |
| `email` | `String` | Yes | — | Adresse e-mail à valider (les espaces sont supprimés et l'adresse est convertie en minuscules automatiquement). Example: `user@example.com`. |
| `type` | `String` | Yes | — | Type de validation : validation, login, onboarding ou oneTimeLink. |
| `expiresAt` | `String` | No | — | Date d'expiration facultative du code de validation. Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | URL de redirection facultative après la validation. Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | URL de webhook facultative pour les notifications de validation. Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | URL facultative de vérification d'identité. |
| `requires2FA` | `Boolean` | No | — | Indicateur facultatif précisant si l'authentification à deux facteurs est requise. Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "sent",
    "email": "user@example.com",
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

#### 400

```json
{
  "success": false,
  "error": "Invalid email address",
  "code": "INVALID_EMAIL"
}
```

#### `Content-Type`

**Type :** String
**Requis :** Requis
**Valeur :** `application/json`

#### `Authorization`

**Type :** String
**Requis :** Requis
**Valeur :** `Bearer {YOUR_ACCESS_TOKEN}`

### Valeurs de `validationMethod`

| Valeur              | Description                                                            |
| ------------------ | ---------------------------------------------------------------------- |
| `verificationCode` | Envoie un code OTP à 6 chiffres à l'adresse e-mail                        |
| `oneTimeLink`      | Envoie un lien à usage unique à l'adresse e-mail                          |

### Caractéristiques

- **Création de validations** : crée de nouvelles validations d'e-mail avec une configuration complète
- **Plusieurs méthodes** : prise en charge des codes de vérification et des liens à usage unique
- **Types de validation** : validation standard, connexion, onboarding et liens uniques
- **Configuration avancée** : URL de redirection, webhooks et authentification à deux facteurs
- **Sécurité** : contrôle des tentatives, expiration et prévention des abus
- **Plusieurs langages** : prise en charge de JavaScript, Python, PHP et Swift
- **Gestion des erreurs** : réponses d'erreur détaillées selon les scénarios

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/email-validations
```

- Paramètres du corps : `project`, `validationMethod`, `email`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`
