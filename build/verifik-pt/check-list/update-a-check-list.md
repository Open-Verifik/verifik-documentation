# Atualizar uma checklist

> Atualize uma Check List. Os campos omitidos mantêm os valores atuais
> Canonical docs: https://docs.verifik.co/verifik-pt/check-list/update-a-check-list/

### Endpoint

**PUT** `https://api.verifik.co/v2/check-lists/{id}`

Devolve a lista atualizada. Use isto quando o utilizador adicionar ou remover serviços (featureCodes), alterar o nome ou definir status. Ids inválidos e listas de outros clientes devolvem 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId da Check List da criação ou da listagem. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nome visível. Recortado, 1–150 caracteres. |
| `countries` | `string[]` | No | — | Nomes dos países. Substitui a lista guardada quando enviado. |
| `domains` | `string[]` | No | — | people, vehicles e/ou businesses. Substitui a lista guardada quando enviado. |
| `featureCodes` | `string[]` | No | — | Valores code de AppFeature. Substitui a lista guardada quando enviado. |
| `status` | `string` | No | — | draft ou active. Só rótulo de organização. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "featureCodes": [
    "co-cedula",
    "cl-rut"
  ],
  "domains": [
    "people"
  ]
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

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "ValidationError"
}
```

#### 409 invalid feature

```json
{
  "message": "check_list_invalid_feature",
  "code": "check_list_invalid_feature"
}
```

Atualize uma Check List sua. Envie só os campos que quer alterar. Os campos omitidos mantêm os valores atuais. O documento resultante é revalidado, por isso `name` ainda deve estar presente depois da fusão.

Guardar as alterações não executa consultas e não gasta créditos. No Smart-Agent, os países ficam bloqueados depois da criação — esta API ainda aceita um novo array `countries` se você o enviar.

### Observações

- Os campos omitidos mantêm os valores atuais. Enviar `featureCodes` substitui o array inteiro — não é uma fusão parcial dos códigos.
- Depois da fusão, o Joi ainda exige `name`. Limpar o nome falha com `ValidationError`.
- `featureCodes` desconhecidos devolvem `409` (`check_list_invalid_feature`).
- Uma feature cujo país está fora do `countries` resultante devolve `409` (`check_list_feature_country_mismatch`), salvo se a feature for mundial ou `countries` estiver vazio.
- As atualizações não gastam créditos. Executar um código guardado é uma chamada ao catálogo. O SmartBatch é um produto separado.
- Percurso de produto: [Check List](/verifik-pt/check-list).

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/check-lists/{id}
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `name`, `countries`, `domains`, `featureCodes`, `status`
