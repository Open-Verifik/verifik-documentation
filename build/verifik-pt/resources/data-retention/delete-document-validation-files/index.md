# Excluir arquivos do documento

> Apague as imagens de documentos armazenadas no DigitalOcean Spaces, preservando os resultados da verificação
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/delete-document-validation-files/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}/files`

Remove permanentemente do armazenamento os arquivos de imagem da frente e do verso do documento de um único registro de validação. Os metadados, o status e as pontuações da verificação são preservados para cobrança e relatórios.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | O identificador único do registro de validação de documento |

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

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/document-validations/{id}/files
```

- Parâmetros de caminho: `id`
