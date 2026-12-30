# Lister tous les tickets de support

> Récupérer la liste de tous les tickets de support, avec filtres et pagination facultatifs
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-support-tickets/

### Endpoint

**GET** `https://api.verifik.co/v2/support-tickets`

Récupère la liste des tickets de support, avec filtres et pagination facultatifs.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | Numéro de page pour la pagination. Example: `1`. |
| `limit` | `number` | No | — | Nombre d'éléments par page. Example: `10`. |
| `status` | `string` | No | — | Filtrer par statut du ticket. Example: `open`. |
| `category` | `string` | No | — | Filtrer par catégorie du ticket. Example: `technical`. |
| `priority` | `string` | No | — | Filtrer par priorité du ticket. Example: `high`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "open",
  "category": "technical",
  "priority": "high",
  "countByStatus": true
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": [
    {
      "_id": "support_ticket_123456789",
      "title": "API Integration Issue",
      "description": "Having trouble integrating the biometric validation API...",
      "status": "open",
      "priority": "high",
      "category": "technical",
      "client": "client_123456789",
      "assignedTo": null,
      "tags": [
        "api",
        "authentication",
        "biometric"
      ],
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "counts": {
    "open": 5,
    "pending": 3,
    "in_progress": 2,
    "resolved": 10,
    "closed": 8
  }
}
```

#### Erreur

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/support-tickets
```

- Paramètres de requête : `page`, `limit`, `status`, `category`, `priority`
