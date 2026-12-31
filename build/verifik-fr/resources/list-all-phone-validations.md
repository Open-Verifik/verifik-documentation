# Lister toutes les Phone Validations

> Récupérer une liste de toutes les validations téléphoniques avec filtrage et pagination optionnels
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-phone-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/phone-validations`

Ce service récupère une liste de toutes les validations téléphoniques avec filtrage et pagination optionnels. Vous pouvez filtrer par projet, statut, type et d'autres paramètres pour trouver des validations téléphoniques spécifiques.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Numéro de page pour la pagination (défaut : 1). |
| `limit` | `Number` | No | — | Nombre d'enregistrements par page (défaut : 10, max : 100). |
| `project` | `String` | No | — | Filtrer par ID de projet. |
| `status` | `String` | No | — | Filtrer par statut : new, sent, validated, failed. |
| `type` | `String` | No | — | Filtrer par type : validation, login, onboarding. |
| `countryCode` | `String` | No | — | Filtrer par indicatif pays. Example: `+1`. |
| `phone` | `String` | No | — | Filtrer par numéro de téléphone. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "countryCode": "+1",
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
      "_id": "phone_validation_123456789",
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
      "countryCode": "+1",
      "phone": "1234567890",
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

## Fonctionnalités

- **Liste complète** : Récupère toutes les validations téléphoniques de votre compte
- **Pagination** : Prise en charge de la pagination avec contrôle de page et de limite
- **Filtrage avancé** : Filtrer par projet, statut, type, indicatif pays et numéro de téléphone
- **Population des données** : Inclure des informations associées telles que les données client et projet
- **Plusieurs états** : Filtrer par statut (new, sent, validated, failed)
- **Indicatifs pays** : Filtrage spécifique par indicatif international
- **Plusieurs langages** : Prise en charge de JavaScript, Python, PHP et Swift
- **Informations détaillées** : Inclut les tentatives, limites et horodatages de validation

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/phone-validations
```

- Paramètres de requête : `page`, `limit`, `project`, `status`, `type`, `countryCode`, `phone`
