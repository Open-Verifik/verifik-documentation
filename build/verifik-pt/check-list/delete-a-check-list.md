# Apagar uma checklist

> Apague uma Check List sua e receba o documento removido
> Canonical docs: https://docs.verifik.co/verifik-pt/check-list/delete-a-check-list/

### Endpoint

**DELETE** `https://api.verifik.co/v2/check-lists/{id}`

Remove a lista da coleção do cliente e devolve o documento que foi apagado. Depois desta chamada, GET / PUT / DELETE no mesmo id devolvem 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId da Check List da criação ou da listagem. |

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
    "_id": "6aa224c87034a338385c28c0",
    "client": "507f1f77bcf86cd799439013",
    "name": "KYC Colombia",
    "countries": [
      "Colombia",
      "Chile"
    ],
    "domains": [
      "people"
    ],
    "featureCodes": [
      "co-cedula"
    ],
    "status": "draft",
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:33:00.000Z"
  }
}
```

#### 403

```json
{
  "message": "Client context required",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "check_list_not_found",
  "code": "check_list_not_found"
}
```

Apague uma Check List sua. A API devolve o documento apagado em `{ data }`. Um ObjectId inválido, uma lista inexistente ou uma lista de outro cliente devolve `404`.

Apagar não executa consultas e não gasta créditos. O histórico do catálogo e os trabalhos SmartBatch que usaram os mesmos códigos de feature não são removidos.

### Observações

- O corpo `200` é o documento apagado, não um objeto vazio.
- ObjectIds inválidos e listas de outros clientes devolvem `404` (`check_list_not_found`).
- Apagar não gasta créditos e não cancela trabalhos do catálogo ou do SmartBatch.
- Não existe um endpoint para executar a checklist. Veja [Check List](/verifik-pt/check-list) e [SmartBatch](/verifik-pt/smart-batch).

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/check-lists/{id}
```

- Parâmetros de caminho: `id`
