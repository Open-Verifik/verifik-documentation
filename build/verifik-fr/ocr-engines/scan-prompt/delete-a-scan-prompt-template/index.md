# Supprimer un modèle Scan Prompt

> Supprimez un modèle Scan Prompt
> Canonical docs: https://docs.verifik.co/verifik-fr/ocr-engines/scan-prompt/delete-a-scan-prompt-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

Supprimez définitivement un modèle Scan Prompt du client. Les modèles système ne peuvent pas être supprimés avec un jeton client.

- Suppression définitive
- Modèles système protégés

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId unique du modèle à supprimer. Example: `template_id_123`. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Sample Responses

#### 200 OK

Confirmation du modèle supprimé.

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Custom CC Template",
    "deleted": true
  }
}
```

#### 403 Forbidden

Tentative de suppression d'un modèle système.

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot delete system templates"
}
```

#### 404 Not Found

Modèle introuvable.

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## Fonctionnalités

- **Suppression de modèles** : supprimez définitivement des modèles
- **Contrôle d'accès** : les clients ne peuvent supprimer que leurs propres modèles
- **Protection des modèles système** : les clients ne peuvent pas supprimer les modèles système
- **Suppression sécurisée** : vérifie le propriétaire du modèle avant la suppression

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- En-têtes : `Accept: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis).
