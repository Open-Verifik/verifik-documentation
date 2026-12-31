# Lister toutes les validations biométriques

> Récupérer une liste de validations biométriques selon les filtres et paramètres indiqués
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-biometric-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations`

Récupérez une liste paginée et filtrable des validations biométriques appartenant à votre client authentifié.

- Lecture gratuite (0 crédit)
- Pagination et filtres

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Numéro de page (à partir de `1`). |
| `perPage` | `number` | No | `20` | Éléments par page. Example: `10`. |
| `offset` | `number` | No | — | Alternative à `page` pour ignorer des enregistrements. |
| `populates[]` | `string[]` | No | — | Entités associées à développer. Values: `client`, `project`, `projectFlow`. |
| `where_status` | `string` | No | — | Filtrer par statut de validation. Values: `new`, `sent`, `validated`, `failed`, `expired`. Example: `validated`. |
| `where_type` | `string` | No | — | Filtrer par type de validation. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. Example: `login`. |
| `where_livenessSession` | `string` | No | — | Filtrer par ObjectId de session de vivacité. |
| `in_status` | `string[]` | No | — | Filtrer par plusieurs statuts (par ex. `in_status[]=validated&in_status[]=failed`). |
| `where>_createdAt` | `string` | No | — | Filtrer les enregistrements créés après une date ISO (par ex. `2026-12-01`). |
| `sort` | `string` | No | `-createdAt` | Ordre de tri (préfixe `-` pour un tri décroissant). Example: `-createdAt`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "validated",
  "where_type": "login",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK

Liste paginée des validations biométriques.

```json
{
  "success": true,
  "data": [
    {
      "_id": "biometric_validation_123456789",
      "status": "validated",
      "identifier": "user@example.com",
      "type": "login",
      "livenessScore": 0.95,
      "riskScore": 0.05,
      "createdAt": "2026-12-09T10:30:00Z",
      "updatedAt": "2026-12-09T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### 401 Unauthorized

Jeton Bearer absent ou invalide.

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/biometric-validations
```

- En-têtes : `Accept: application/json`, `Authorization: Bearer <token>`
- Paramètres de requête : `page`, `perPage`, `offset`, `populates[]`, `where_status`, `where_type`, `where_livenessSession`, `in_status`, `where>_createdAt`, `sort`.
