# Créer une personne avec vivacité

> Enregistrez une personne avec contrôle de vivacité, recherche faciale des doublons et fusion facultative avec une correspondance existante.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-person-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons/search-live-face`

Enregistrez une personne en un seul appel atomique qui combine le contrôle de vivacité faciale passif, la déduplication par similarité 1:N dans une collection cible et la création de la personne.

- Vivacité + déduplication 1:N + enregistrement
- Protection contre les doublons (409)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nom complet (les chiffres sont supprimés côté serveur). Example: `Jane Doe`. |
| `images` | `string[]` | Yes | — | Images du visage en base64 brut (sans préfixe d'URL `data:`). |
| `gender` | `string` | Yes | — | Code du genre (`M` ou `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | Yes | — | Date de naissance (`YYYY-MM-DD`). Example: `1990-01-15`. |
| `collection_id` | `string` | Yes | — | `_id` unique de la collection dans laquelle enregistrer la personne et rechercher les doublons. Example: `65b9592267cc4f096dbe743d`. |
| `liveness_min_score` | `number` | Yes | — | Score de vivacité minimal (`0.5`–`1.0`). Example: `0.65`. |
| `min_score` | `number` | Yes | — | Score minimal de correspondance faciale pour la recherche interne de doublons (`0.5`–`1.0`). Example: `0.8`. |
| `search_mode` | `string` | Yes | — | Mode du moteur de recherche (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `nationality` | `string` | No | — | Nationalité facultative. Example: `CO`. |

### Example Request Body

```json
{
  "name": "Jane Doe",
  "gender": "F",
  "date_of_birth": "1990-01-15",
  "nationality": "CO",
  "collection_id": "65b9592267cc4f096dbe743d",
  "liveness_min_score": 0.65,
  "min_score": 0.8,
  "search_mode": "FAST",
  "images": [
    "<base64>",
    "<base64>"
  ]
}
```

### Sample Responses

#### 200 OK

Vivacité validée, aucun doublon trouvé, personne enregistrée.

```json
{
  "id": "PL8A2",
  "data": {
    "_id": "65175da13e81e4fabc12345",
    "name": "Jane Doe",
    "gender": "F",
    "date_of_birth": "1990-01-15T00:00:00.000Z",
    "collections": [
      "65b9592267cc4f096dbe743d"
    ],
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T20:16:34.841Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Duplicate / Liveness

```json
{
  "message": "409:duplicated_person",
  "code": "ERROR"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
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

- La route est `POST /v2/face-recognition/persons/search-live-face` (et non `/persons/liveness`).
- `collection_id` est un seul `_id` de collection (et non un tableau `collections`).
- `liveness_min_score` et `min_score` doivent être compris entre `0.5` et `1` ; `search_mode` doit valoir `FAST` ou `ACCURATE`.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/persons/search-live-face
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `name`, `images`, `gender`, `date_of_birth`, `collection_id`, `liveness_min_score`, `min_score`, `search_mode`.
