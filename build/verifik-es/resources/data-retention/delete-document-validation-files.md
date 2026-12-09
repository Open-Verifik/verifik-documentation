# Eliminar Archivos de Documento

> Borra las imágenes almacenadas de una validación de documento conservando sus resultados
> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/delete-document-validation-files/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}/files`

Elimina permanentemente los archivos de imagen (frente y reverso) de una validación de documento. Los metadatos de verificación, el estado y los puntajes se conservan para facturación y reportes.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único del registro de validación de documento |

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

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/document-validations/{id}/files
```

- Path params: `id`
