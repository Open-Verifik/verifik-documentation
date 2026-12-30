# Récupérer une validation d'e-mail

> Récupérer une validation d'e-mail précise à partir de son identifiant unique
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/retrieve-an-email-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations/{id}`

Ce service récupère une validation d'e-mail précise à partir de son identifiant unique. La réponse contient tous les détails du processus de validation, notamment le statut, les informations OTP et les données du projet associé.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Paramètre de chemin avec l'identifiant unique. |

### Example Path Parameters

```json
{
  "id": "email_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "project",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "project": {
      "_id": "project_123456789",
      "name": "Example Project",
      "description": "Example project description"
    },
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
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
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "success": false,
  "error": "Email validation not found",
  "code": "EMAIL_VALIDATION_NOT_FOUND"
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

### Caractéristiques

- **Récupération par ID** : obtenez une validation d'e-mail précise grâce à son ID unique
- **Informations complètes** : inclut tous les détails du processus de validation
- **Données associées** : informations sur le client, le projet et le flux de projet
- **Statut détaillé** : statut actuel, tentatives, limites et horodatages
- **Configuration** : URL de redirection, webhooks et paramètres de sécurité
- **Plusieurs langages** : prise en charge de JavaScript, Python, PHP et Swift
- **Gestion des erreurs** : réponses d'erreur détaillées selon les scénarios

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/email-validations/{id}
```

- Paramètres de chemin : `id`
