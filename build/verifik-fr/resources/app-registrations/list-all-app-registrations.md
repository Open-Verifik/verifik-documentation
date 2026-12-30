# Lister les inscriptions d'application

> Récupérez toutes les inscriptions d'application, avec filtrage et pagination facultatifs
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-registrations/list-all-app-registrations/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations`

Récupérez une liste paginée de toutes les inscriptions d'application associées à l'utilisateur authentifié. Vous pouvez filtrer par statut, projet et autres critères.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | Numéro de page (par défaut : 1) |
| `limit` | `integer` | No | `10` | Nombre d'éléments par page (par défaut : 10, max : 100) |
| `wherestatus` | `string` | No | — | Filtrer par statut (STARTED, ONGOING, COMPLETED, COMPLETED_WITHOUT_KYC, FAILED, NEEDS_MANUAL_VERIFICATION, EXPIRED) |
| `whereproject` | `string` | No | — | Filtrer par ID de projet |
| `whereprojectFlow` | `string` | No | — | Filtrer par ID de flux de projet |
| `instatus` | `array` | No | — | Filtrer par plusieurs statuts (["ONGOING", "COMPLETED"]) |
| `populates[]` | `array` | No | — | Inclut les objets associés. Disponibles : project, projectFlow, emailValidation, phoneValidation, biometricValidation, documentValidation, informationValidation, person |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "where_status": "ONGOING"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "ONGOING",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "Invalid parameter: limit must be between 1 and 100",
  "code": "MissingParameter"
}
```

### Remarques

-   **Pagination** : utilisez les paramètres `page` et `limit` pour parcourir les résultats. La limite par défaut est de 10 éléments par page, avec un maximum de 100.
-   **Filtrage** : combinez plusieurs paramètres de requête pour filtrer les résultats. Exemple : `?where_status=ONGOING&where_project=507f1f77bcf86cd799439011`
-   **Plusieurs statuts** : utilisez `in_status` sous forme de tableau pour filtrer par plusieurs statuts : `?in_status[]=ONGOING&in_status[]=COMPLETED`
-   **Métadonnées de la réponse** : la réponse inclut `total` (nombre total), `limit`, `page` et `pages` pour gérer la pagination.
-   **Populates** : utilisez `populates[]` pour inclure les objets associés dans la réponse et limiter les appels d'API supplémentaires.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/app-registrations
```

- Paramètres de requête : `page`, `limit`, `wherestatus`, `whereproject`, `whereprojectFlow`, `instatus`, `populates[]`
