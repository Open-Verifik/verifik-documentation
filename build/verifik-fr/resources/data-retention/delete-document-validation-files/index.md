# Supprimer les fichiers d'un document

> Effacer les images de documents stockées dans DigitalOcean Spaces tout en conservant les résultats de vérification
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/data-retention/delete-document-validation-files/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}/files`

Supprime définitivement du stockage les images recto et verso du document pour une seule validation. Les métadonnées, le statut et les scores de vérification sont conservés à des fins de facturation et de reporting.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique de la validation de document |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6add0c680b29eb28766c82ce",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "documentType": "CC",
    "files": [],
    "url": null,
    "backUrl": null,
    "hasFrontImage": false,
    "hasBackImage": false,
    "retention": {
      "purgedAt": "2026-10-26T22:30:00.000Z",
      "purgeReason": "manual_delete"
    }
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Document validation not found",
  "code": "NotFound"
}
```

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/document-validations/{id}/files
```

- Paramètres de chemin : `id`
