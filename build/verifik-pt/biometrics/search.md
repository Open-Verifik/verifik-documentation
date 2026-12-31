# Busca facial (1:N)

> Busque um rosto em uma coleção (identificação 1:N)
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/search/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search`

Busque uma ou mais imagens faciais em uma coleção cadastrada (1:N) e receba as pessoas correspondentes em ordem decrescente de pontuação de similaridade acima de min_score.

- Deduplicação e identificação 1:N
- Até 100 correspondências ordenadas

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | Array de 1 a 3 imagens faciais em base64 da mesma pessoa. |
| `min_score` | `number` | Yes | — | Limite de correspondência (`0.2`–`1.0`). Obrigatório: se omitido, retorna `409 MissingParameter`. Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Modo do motor de busca (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | UUID `code` opcional da coleção para limitar a busca. Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | Número máximo de correspondências ordenadas a retornar (até `100`). |

### Example Request Body

```json
{
  "images": [
    "<base64>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

Array ordenado das pessoas cadastradas correspondentes acima de min_score.

```json
{
  "id": "SRCH1",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.93,
      "thumbnails": [
        {
          "id": "thumb_id",
          "thumbnail": "<base64>"
        }
      ]
    }
  ],
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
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

- Informe de 1 a 3 imagens da mesma pessoa em `images` para aumentar a taxa de localização.
- Use `collections[].code` (UUID de 36 caracteres) como `collection_id`.
- Consulte [Requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `images`, `min_score` (`0.2`–`1.0`), `search_mode` (`FAST` | `ACCURATE`). Opcional: `collection_id`, `max_results`.
