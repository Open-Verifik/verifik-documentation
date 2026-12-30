# Récupérer une collection

> Récupérez une collection à partir de son _id, à ne pas confondre avec le paramètre code.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/retrieve-a-collection/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Récupérez une collection de reconnaissance faciale à partir de son _id MongoDB unique (et non du paramètre code, un UUID).

- Lecture gratuite (0 crédit)
- Utilise _id (et non le code UUID)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique de la collection (`_id` dans les réponses, pas `code`). Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

Objet collection unique placé dans data.

```json
{
  "data": {
    "_id": "65b9592267cc4f096dbe743d",
    "deleted": false,
    "name": "Ejemplo Ene 30",
    "project": "65b955fe0577440932c77481",
    "description": "default collection for project 65b955fe0577440932c77481",
    "client": "6158e492dd0767a2b8b3f829",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "updatedAt": "2024-01-30T20:16:34.841Z",
    "createdAt": "2024-01-30T20:16:34.841Z",
    "__v": 0
  }
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404 Not Found

```json
{
  "message": "invalid_collection",
  "code": "ERROR"
}
```

## Remarques

- **`id` et `code`** : cette route utilise le `_id` du document de la collection, et non le champ `code`.
- **Objet unique** : la réponse contient une seule collection dans `data`.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/collections/{id}
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (`_id` requis).
