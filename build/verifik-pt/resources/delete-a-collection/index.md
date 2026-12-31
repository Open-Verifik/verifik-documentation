# Excluir uma coleção

> Exclua permanentemente uma coleção de reconhecimento facial pelo id único. Remove o registro da coleção e a desvincula dos projetos e pessoas relacionados.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/delete-a-collection/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Exclua permanentemente uma coleção de reconhecimento facial do seu cliente pelo _id único. Apaga o documento da coleção e a desvincula dos projetos e pessoas relacionados.

- Exclusão física permanente
- Desvincula projetos e pessoas

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único da coleção a excluir (`_id` nas respostas). Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

Cópia do documento da coleção excluída.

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

## Notas

- **Irreversível**: a exclusão remove o registro da coleção e a desvincula de projetos e pessoas.
- **Sem corpo**: apenas o `id` da rota é obrigatório; não envie um corpo JSON.
- **Resposta**: `data` contém uma cópia do objeto da coleção excluída para auditoria ou confirmação na interface.

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/face-recognition/collections/{id}
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de rota: `id` (obrigatório).
