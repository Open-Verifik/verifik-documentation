# Busca facial 1:N (ao vivo)

> Busca 1:N com prova de vida na imagem probe
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/search-live-face/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-live-face`

Executa a prova de vida facial passiva em uma única captura e, se liveness_min_score for atingido, faz uma busca de similaridade 1:N na sua coleção cadastrada.

- Prova de vida + busca 1:N
- PAD iBeta Nível 2

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | String de uma única imagem facial em base64. Example: `<base64>`. |
| `os` | `string` | Yes | — | Origem da captura (`ANDROID`, `IOS` ou `DESKTOP`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `liveness_min_score` | `number` | Yes | — | Limiar de prova de vida passiva (`0.5`–`1.0`). Example: `0.6`. |
| `min_score` | `number` | Yes | — | Limiar de correspondência facial (`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Modo do motor de busca (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | UUID `code` opcional da coleção para limitar a busca. Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "liveness_min_score": 0.6,
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

Pontuação de prova de vida e pessoas correspondentes ordenadas.

```json
{
  "id": "SLF01",
  "data": {
    "persons": [
      {
        "id": "person_id",
        "score": 0.97
      }
    ],
    "liveness_score": 0.92
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## Requisitos da imagem

Aplicam-se regras mais rigorosas de captura para prova de vida (caixa do rosto `>= 224x224`, margem `>= 25px`, distância interpupilar `>= 80px`, inclinação/rotação `<= ±30°`). Consulte [Requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search-live-face
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `image`, `os`, `liveness_min_score`, `min_score`, `search_mode`. Opcional: `collection_id`.
