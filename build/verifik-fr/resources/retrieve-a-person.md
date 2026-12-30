# Récupérer une personne

> Récupérer une fiche de personne précise à partir de son identifiant unique
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/retrieve-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Récupérez une fiche de personne enrôlée à partir de son _id MongoDB, avec les collections, les notes, le statut et les métadonnées d'enrôlement.

- Lecture gratuite (0 crédit)
- Limité au locataire

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | `_id` MongoDB de la personne. Example: `person_123456789`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

Objet de la personne enregistrée.

```json
{
  "id": "PR2K9",
  "data": {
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
      "collection_123456789"
    ],
    "notes": "VIP customer",
    "client": "client_123456789",
    "status": "active",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Person not found",
  "message": "PERSON_NOT_FOUND"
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

- `{id}` est le `_id` de la personne renvoyé par les endpoints de création, de recherche ou de liste.
- Voir [L'objet Person](/verifik-fr/resources/the-person-object) pour tous les champs.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/{id}
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis).
