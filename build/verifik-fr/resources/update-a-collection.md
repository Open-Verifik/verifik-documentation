# Mettre à jour une collection

> Mettez à jour une collection de reconnaissance faciale existante à l'aide de son identifiant unique. Vous pouvez modifier le nom, la description et le projet et, si vous le souhaitez, synchroniser les personnes qui appartiennent à la collection.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/update-a-collection/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Mettez à jour une collection de reconnaissance faciale qui vous appartient à l'aide de son _id unique. Permet de modifier le nom, la description ou le projet associé, et de rapprocher les membres de la collection avec le tableau facultatif people.

- Synchronisé avec le moteur facial
- Rapprochement facultatif des personnes

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique de la collection à mettre à jour (`_id` dans les réponses). Example: `65b9592267cc4f096dbe743d`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nom affiché de la collection (requis à chaque mise à jour). Example: `Updated name`. |
| `description` | `string` | No | — | Description facultative. Example: `Updated description`. |
| `project` | `string` | No | — | ObjectId facultatif du projet à associer à la collection. |
| `people` | `object[]` | No | — | Liste facultative d'objets personne avec `_id` ou `id` ; si elle est envoyée, les membres de la collection sont rapprochés. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Example Request Body

```json
{
  "name": "Updated name",
  "description": "Description mise à jour"
}
```

### Sample Responses

#### 200 OK

Objet de la collection mise à jour.

```json
{
  "data": {
    "__v": 0,
    "_id": "65b9592267cc4f096dbe743d",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "name": "Updated name",
    "client": "6158e492dd0767a2b8b3f829",
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T21:00:00.000Z",
    "description": "Updated description"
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

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

## Remarques

- **`name`** : requis dans le corps de chaque mise à jour.
- **`people`** : si ce champ est fourni, l'API rapproche les membres de la collection avec les ID de personnes indiqués.
- **Synchronisation de la reconnaissance faciale** : le serveur synchronise aussi les métadonnées de la collection avec le service de reconnaissance faciale de Verifik lorsque le nom ou la description change.

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/face-recognition/collections/{id}
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis). Corps : `name` (requis), `description`, `project`, `people`.
