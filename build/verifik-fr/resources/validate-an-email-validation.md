# Confirmer une validation d'e-mail

> Confirmer une validation d'e-mail en fournissant le code de vérification
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/validate-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/{id}/validate`

Ce service confirme une validation d'e-mail à partir du code de vérification fourni. Le système compare ce code à celui qui est enregistré et met à jour le statut de validation en conséquence.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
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

### Example Request Body

```json
{
  "verificationCode": "123456"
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
    "status": "validated",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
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

#### 400

```json
{
  "success": false,
  "error": "Invalid verification code",
  "code": "INVALID_CODE"
}
```

#### 409

```json
{
  "success": false,
  "error": "Verification code expired",
  "code": "CODE_EXPIRED"
}
```

#### 410

```json
{
  "success": false,
  "error": "Maximum attempts exceeded",
  "code": "MAX_ATTEMPTS_EXCEEDED"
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

- **Validation du code** : valide les codes OTP à 6 chiffres envoyés par e-mail
- **Contrôle des tentatives** : suit le nombre de tentatives de validation et les limites maximales
- **Expiration** : gère les codes expirés avec des réponses adaptées
- **Mise à jour du statut** : met à jour le statut de validation après une vérification réussie
- **Horodatages** : enregistre le moment où la validation a été terminée
- **Plusieurs langages** : prise en charge de JavaScript, Python, PHP et Swift
- **Gestion des erreurs** : réponses d'erreur détaillées selon les scénarios

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/email-validations/{id}/validate
```

- Paramètres de chemin : `id`
