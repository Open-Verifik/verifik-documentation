# Créer une personne

> Créer une nouvelle personne dans le système de reconnaissance faciale
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-person/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons`

Enrôlez une nouvelle personne dans l'index de reconnaissance faciale de Verifik avec 1 à 3 poses du visage en base64 brut, des métadonnées et, en option, son appartenance à des collections.

- De 1 à 3 poses du visage
- 412 Returns Existing Match

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nom complet de la personne. Example: `John Doe`. |
| `images` | `string[]` | Yes | — | De 1 à 3 images de visage en base64 brut (sans préfixe d'URL `data:`). Plusieurs poses améliorent la précision de la correspondance. |
| `gender` | `string` | No | — | Code du genre (`M` ou `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | Date ISO 8601 (`YYYY-MM-DD`). Example: `1990-01-15`. |
| `nationality` | `string` | No | — | Nationalité ou code pays ISO. Example: `US`. |
| `collections` | `string[]` | No | — | Identifiants `_id` ou `code` des collections dans lesquelles enrôler cette personne. |
| `notes` | `string` | No | — | Notes libres facultatives. Example: `VIP customer`. |

### Example Request Body

```json
{
  "name": "John Doe",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "gender": "M",
  "date_of_birth": "1990-01-15",
  "nationality": "US",
  "collections": [
    "<collection_id_or_code>"
  ],
  "notes": "VIP customer"
}
```

### Sample Responses

#### 200 OK

Objet personne enrôlé, placé dans l'enveloppe certifiée Verifik.

```json
{
  "id": "PR9K1",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "John Doe",
    "gender": "M",
    "date_of_birth": "1990-01-15",
    "nationality": "US",
    "thumbnails": [],
    "collections": [
      "6612a020a55c329bfb3f62e6"
    ],
    "notes": "VIP customer",
    "client": "6158e492dd0767a2b8b3f829",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 412 Already Enrolled

Nom + date_of_birth déjà enrôlés dans la collection ; renvoie la personne existante et ses miniatures.

```json
{
  "message": "person_already_set",
  "code": "PreconditionFailed",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "Maria Perez",
    "date_of_birth": "1994-02-07",
    "gender": "F",
    "collections": [
      {
        "_id": "6612a020a55c329bfb3f62e6",
        "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
        "name": "CholloApp"
      }
    ],
    "thumbnails": [
      {
        "id": "thumb-1",
        "thumbnail": "<base64>"
      }
    ]
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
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

- `images` doit contenir des chaînes base64 brutes ; des données très courtes peuvent renvoyer `412:only_images_in_base64`.
- En cas de `412 person_already_set`, `data` renvoie la personne existante et ses `thumbnails`, ce qui vous permet de la mettre à jour ou de la vérifier en 1:1 directement (ou d'utiliser [Rechercher une personne par nom](/verifik-fr/resources/lookup-a-person)).
- Voir [L'objet Person](/verifik-fr/resources/the-person-object) pour le schéma complet.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/persons
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `name`, `images` (1 à 3 chaînes base64 brutes). Facultatif : `gender`, `date_of_birth`, `nationality`, `collections`, `notes`.
