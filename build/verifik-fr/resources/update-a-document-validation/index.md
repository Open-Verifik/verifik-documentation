# Mettre à jour une validation de document

> Mettez à jour une validation de document existante via PUT /v2/document-validations/{id}.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/update-a-document-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}`

Mettez à jour une validation de document existante à partir de son _id. Remarque : les mises à jour génériques renvoient actuellement method_not_set ; utilisez les endpoints d'action dédiés, comme PUT /v2/document-validations/{id}/validate (validation de nom), pour les changements d'état pris en charge.

- Voir PUT .../validate pour la validation de nom
- Limité au locataire

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId unique de la validation de document. Example: `document_validation_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | Statut de validation cible. |
| `documentData` | `object` | No | — | Charge utile des données du document. |
| `riskScore` | `number` | No | — | Score d'évaluation du risque. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Request Body

```json
{
  "status": "ACTIVE"
}
```

### Sample Responses

#### 405 Not Implemented

La mise à jour générique d'une validation de document renvoie method_not_set.

```json
{
  "error": "Method not allowed",
  "message": "method_not_set"
}
```

> **WARNING: Comportement actuel de la mise à jour**
Les mises à jour génériques sur `PUT /v2/document-validations/{id}` renvoient actuellement `method_not_set`. Utilisez plutôt les endpoints d'action dédiés :
- [Créer une validation de nom](/verifik-fr/resources/create-a-name-validation) (`PUT /v2/document-validations/{id}/validate`)
- [Créer une validation de document](/verifik-fr/resources/create-a-document-validation) (`POST /v2/document-validations`)

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/document-validations/{id}
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis). Remarque : renvoie `method_not_set` ; utilisez `PUT /v2/document-validations/{id}/validate` pour la validation de nom.
