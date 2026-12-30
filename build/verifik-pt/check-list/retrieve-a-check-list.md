# Obter uma checklist

> Obtenha uma Check List por id na sua conta de cliente
> Canonical docs: https://docs.verifik.co/verifik-pt/check-list/retrieve-a-check-list/

### Endpoint

**GET** `https://api.verifik.co/v2/check-lists/{id}`

Devolve a lista guardada: name, countries, domains, featureCodes e status. Use esses códigos com as URLs correspondentes do SmartCheck / catálogo. Não há ação de executar checklist neste caminho.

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
      "people",
      "vehicles"
    ],
    "featureCodes": [
      "co-cedula",
      "cl-rut"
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

Carregue uma Check List por id. A lista deve pertencer ao cliente do JWT. Um ObjectId inválido, uma lista inexistente ou uma lista de outro cliente devolve `404`.

Esta chamada não executa consultas e não gasta créditos. Use `featureCodes` do documento para chamar cada API do catálogo você mesmo.

### Observações

- ObjectIds inválidos e listas de outros clientes devolvem `404` (`check_list_not_found`).
- A resposta não inclui uma URL de retomada hospedada nem uma URL de lote. A Check List só guarda a combinação.
- Para alterar campos, use [Atualizar uma checklist](/verifik-pt/check-list/update-a-check-list). Para removê-la, use [Apagar uma checklist](/verifik-pt/check-list/delete-a-check-list).
- Executar um código de `featureCodes` é uma chamada normal ao catálogo e gasta créditos aí. Veja SmartCheck.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/check-lists/{id}
```

- Parâmetros de caminho: `id`
