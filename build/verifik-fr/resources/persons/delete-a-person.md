# Supprimer une personne

> Supprimez l'enregistrement d'une personne du système de reconnaissance faciale
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/persons/delete-a-person/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Supprimez définitivement une personne et ses encodages faciaux de l'index de reconnaissance faciale, ou transmettez le paramètre de requête facultatif collection pour la retirer d'une seule collection.

- Suppression biométrique définitive
- MCP: face_recognition_persons_delete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | `_id` MongoDB de la personne. Example: `person_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `collection` | `string` | No | — | ID de collection facultatif pour retirer la personne de cette seule collection, au lieu de supprimer l'enregistrement complet, lorsqu'elle appartient encore à d'autres collections. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

Confirmation de la personne supprimée.

```json
{
  "id": "PD5M1",
  "data": {
    "_id": "person_123456789"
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

- **Suppression définitive** : lorsque la personne est entièrement supprimée, les encodages faciaux et les données d'enregistrement associées sont définitivement effacés.
- **Paramètre `collection`** : utilisez-le lorsque vous voulez seulement retirer la personne d'une collection.

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/face-recognition/persons/{id}
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis). Requête facultative : `collection`.
