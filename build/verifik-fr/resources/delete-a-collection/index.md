# Supprimer une collection

> Supprimez définitivement une collection de reconnaissance faciale à l'aide de son identifiant unique. Efface l'enregistrement de la collection et le détache des projets et personnes associés.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/delete-a-collection/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Supprimez définitivement une collection de reconnaissance faciale de votre client à l'aide de son _id unique. Efface le document de la collection et le détache des projets et personnes associés.

- Suppression physique définitive
- Détache projets et personnes

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique de la collection à supprimer (`_id` dans les réponses). Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

Copie du document de la collection supprimée.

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

- **Irréversible** : la suppression efface l'enregistrement de la collection et le détache des projets et des personnes.
- **Sans corps** : seul l'`id` du chemin est requis ; n'envoyez pas de corps JSON.
- **Réponse** : `data` contient une copie de l'objet de la collection supprimée, pour l'audit ou la confirmation dans l'interface.

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/face-recognition/collections/{id}
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis).
