# Verificar rosto (1:1 com pessoa cadastrada)

> Compare imagens de rosto com uma pessoa cadastrada específica pelo ID
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/verify-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/verify`

Verifique se uma ou mais imagens de rosto correspondem a uma pessoa cadastrada específica pelo _id do MongoDB. Retorna o perfil cadastrado e a pontuação de similaridade quando min_score é atingido.

- 1:1 com o ID da pessoa cadastrada
- Coleção opcional

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | `_id` do MongoDB da pessoa cadastrada a comparar. Example: `68defec6a9a7b4933d5652f3`. |
| `images` | `string[]` | Yes | — | Imagens do rosto da pessoa em base64 puro. |
| `min_score` | `number` | Yes | — | Limite de correspondência (`0.5`–`1.0`). Example: `0.75`. |
| `search_mode` | `string` | Yes | — | Modo do motor (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | Coleção opcional a usar quando a pessoa pertence a várias coleções. |

### Example Request Body

```json
{
  "id": "68defec6a9a7b4933d5652f3",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "min_score": 0.75,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

Perfil da pessoa cadastrada verificada e pontuação de similaridade.

```json
{
  "id": "9DVKW",
  "data": {
    "match": {
      "id": "68defec6a9a7b4933d5652f3",
      "name": "Jane Doe",
      "score": 0.9132,
      "gender": "F",
      "date_of_birth": "1990-01-15",
      "thumbnails": [
        {
          "id": "thumb-uuid",
          "thumbnail": "<base64>"
        }
      ],
      "collections": []
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 9, 2026 12:12 AM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"min_score\" is required",
  "code": "MissingParameter"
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

- Diferente da [busca facial (1:N)](/verifik-pt/biometrics/search), use este endpoint quando você já sabe com qual `id` de pessoa cadastrada quer comparar.
- Para comparar dois conjuntos de imagens quaisquer sem um `id` cadastrado, use a [comparação facial](/verifik-pt/biometrics/compare).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/verify
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `id`, `images`, `min_score` (`0.5`–`1.0`), `search_mode`. Opcional: `collection_id`.
