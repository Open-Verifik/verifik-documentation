# Excluir uma pessoa

> Exclua o registro de uma pessoa do sistema de reconhecimento facial
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/persons/delete-a-person/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Exclua permanentemente uma pessoa e suas codificações faciais do índice de reconhecimento facial, ou envie o parâmetro de consulta opcional collection para removê-la de apenas uma coleção.

- Exclusão biométrica permanente
- MCP: face_recognition_persons_delete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | `_id` do MongoDB da pessoa. Example: `person_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `collection` | `string` | No | — | ID opcional de uma coleção para remover a pessoa só dessa coleção, em vez de excluir o registro completo, quando ela ainda pertence a outras coleções. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

Confirmação da pessoa excluída.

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

## Notas

- **Exclusão permanente**: quando a pessoa é removida por completo, as codificações faciais e os dados de cadastro relacionados são excluídos permanentemente.
- **Parâmetro `collection`**: use quando você só precisa remover a pessoa de uma coleção.

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/face-recognition/persons/{id}
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de rota: `id` (obrigatório). Consulta opcional: `collection`.
