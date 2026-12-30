# Lister toutes les personnes

> Récupérer la liste de toutes les personnes du système de reconnaissance faciale
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/list-all-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons`

Renvoie les personnes enrôlées pour votre client, avec pagination, filtres de collection ou de statut et développement facultatif des relations.

- Lecture gratuite (0 crédit)
- Paginé (100 max. par page)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Numéro de page. Example: `1`. |
| `limit` | `number` | No | `10` | Taille de la page (max. `100`). |
| `collection` | `string` | No | — | Filtrer par ID de collection. |
| `status` | `string` | No | — | Filtrer par statut d'enrôlement. Values: `active`, `inactive`, `pending`. Example: `active`. |
| `populates[]` | `string[]` | No | — | Données associées à inclure (`collections`, `client`). Values: `collections`, `client`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "active",
  "populates[]": [
    "collections"
  ]
}
```

### Sample Responses

#### 200 OK

Tableau paginé des personnes enrôlées.

```json
{
  "id": "PL7Q1",
  "data": [
    {
      "_id": "person_123456789",
      "name": "John Doe",
      "gender": "M",
      "date_of_birth": {
        "year": 1990,
        "month": 1,
        "day": 15
      },
      "nationality": "US",
      "collections": [
        {
          "_id": "collection_123456789",
          "name": "VIP Customers"
        }
      ],
      "notes": "VIP customer",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Invalid Params

```json
{
  "message": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## Remarques

- `limit` est plafonné à **100** ; utilisez `page` pour parcourir de grands ensembles de résultats.
- Utilisez `populates[]` lorsque vous avez besoin des objets `collections` ou `client` intégrés plutôt que de leurs simples ID.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de requête : `page`, `limit`, `collection`, `status`, `populates[]`.
