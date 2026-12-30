# Excluir uma validação de documento

> Remova permanentemente um registro de validação de documento específico
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/delete-a-document-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}`

Exclua permanentemente um registro específico de validação de documento da sua conta Verifik. Para eliminar somente as imagens armazenadas e manter os metadados de auditoria, use DELETE /v2/document-validations/{id}/files.

- Exclusão permanente e irreversível
- Restrito ao tenant

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId único da validação de documento a ser removida permanentemente. Example: `document_validation_123456789`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Sample Responses

#### 200 OK

Validação de documento excluída.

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

> **WARNING: Exclusão permanente**
Esta ação não pode ser desfeita e pode afetar registros de aplicativo ou de fluxo de projeto relacionados. Considere exportar os dados de auditoria antes de excluir.

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/document-validations/{id}
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de rota: `id` (obrigatório).
