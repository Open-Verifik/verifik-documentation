# Mettre à jour une personne

> Mettez à jour l'enregistrement d'une personne dans le système de reconnaissance faciale
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/persons/update-a-person/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Mettez à jour partiellement une personne enregistrée à l'aide de son _id MongoDB. N'envoyez que les champs à modifier ; l'envoi d'images remplace tout l'ensemble de visages enregistrés.

- Mises à jour partielles possibles
- images[] remplace les poses enregistrées

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | `_id` MongoDB de la personne. Example: `person_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nom complet (les chiffres peuvent être supprimés côté serveur). Example: `John Doe Updated`. |
| `images` | `string[]` | No | — | 1 à 3 images du visage en base64 brut. **Remplace** tous les visages enregistrés par cet ensemble (sans ajout). |
| `gender` | `string` | No | — | Code du genre (`M` ou `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | Date ISO 8601 (`YYYY-MM-DD`). Example: `1990-01-15`. |
| `nationality` | `string` | No | — | Nationalité ou code pays. Example: `US`. |
| `collections` | `string[]` | No | — | ID des collections à associer à la personne. |
| `notes` | `string` | No | — | Notes libres. Example: `Updated VIP customer`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Example Request Body

```json
{
  "name": "John Doe Updated",
  "gender": "M",
  "notes": "Updated VIP customer"
}
```

### Sample Responses

#### 200 OK

Objet de la personne mise à jour.

```json
{
  "id": "PU4R2",
  "data": {
    "_id": "person_123456789",
    "name": "John Doe Updated",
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
    "notes": "Updated VIP customer",
    "status": "active",
    "updatedAt": "2024-01-16T14:20:00.000Z"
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

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
}
```

## Remarques

- Les mises à jour partielles sont possibles : omettez les champs à laisser inchangés.
- L'envoi d'`images` **remplace** toutes les poses enregistrées ; ajoutez les poses existantes aux nouvelles si vous voulez conserver les deux.

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/face-recognition/persons/{id}
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis). Corps facultatif : `name`, `images`, `gender`, `date_of_birth`, `nationality`, `collections`, `notes`.
