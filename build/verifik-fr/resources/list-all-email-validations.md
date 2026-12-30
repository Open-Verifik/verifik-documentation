# Lister toutes les validations d'e-mail

> Récupérer la liste de toutes les validations d'e-mail, avec filtrage et pagination facultatifs
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-email-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations`

Ce service récupère la liste de toutes les validations d'e-mail, avec filtrage et pagination facultatifs. Vous pouvez filtrer par projet, statut, type et autres paramètres pour trouver des validations précises.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Numéro de page pour la pagination (par défaut : 1). |
| `limit` | `Number` | No | — | Nombre d'enregistrements par page (par défaut : 10, maximum : 100). |
| `project` | `String` | No | — | Filtrer par ID de projet. |
| `status` | `String` | No | — | Filtrer par statut : new, sent, validated, expired, failed. |
| `type` | `String` | No | — | Filtrer par type : validation, login, onboarding, oneTimeLink. |
| `email` | `String` | No | — | Filtrer par adresse e-mail. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "populates[]": [
    "client",
    "project"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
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
      "status": "validated",
      "email": "user@example.com",
      "type": "validation",
      "validationMethod": "verificationCode",
      "expiresAt": "2024-01-15T11:30:00Z",
      "attempts": 1,
      "maxAttempts": 3,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:32:00Z",
      "validatedAt": "2024-01-15T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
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
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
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

- **Liste complète** : récupère toutes les validations d'e-mail de votre compte
- **Pagination** : contrôle du numéro de page et de la limite
- **Filtrage avancé** : filtrez par projet, statut, type et adresse e-mail
- **Développement des données** : inclut les informations associées, comme les données du client et du projet
- **États multiples** : filtrez par statut (new, sent, validated, expired, failed)
- **Plusieurs langages** : prise en charge de JavaScript, Python, PHP et Swift
- **Informations détaillées** : inclut les tentatives, les limites et les horodatages de validation

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/email-validations
```

- Paramètres de requête : `page`, `limit`, `project`, `status`, `type`, `email`
