# Supprimer une validation de document

> Supprimer définitivement une validation de document précise
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/delete-a-document-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}`

Supprimez définitivement une validation de document précise de votre compte Verifik. Pour effacer uniquement les images stockées tout en conservant les métadonnées d'audit, utilisez DELETE /v2/document-validations/{id}/files.

- Suppression définitive et irréversible
- Limité au locataire

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId unique de la validation de document à supprimer définitivement. Example: `document_validation_123456789`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Sample Responses

#### 200 OK

Validation de document supprimée.

```json
{
  "success": true,
  "message": "Document validation deleted successfully",
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Document validation not found",
  "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
```

#### 401 Unauthorized

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

> **WARNING: Suppression définitive**
Cette action est irréversible et peut avoir une incidence sur les inscriptions d'application ou les enregistrements de flux de projet associés. Pensez à exporter les données d'audit avant de supprimer.

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/document-validations/{id}
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres de chemin : `id` (requis).
