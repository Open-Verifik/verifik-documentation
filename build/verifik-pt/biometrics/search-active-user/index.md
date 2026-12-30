# Busca facial 1:N (usuário ativo)

> Variante de busca 1:N sem prova de vida, para sessões ativas
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/search-active-user/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-active-user`

Identificação facial 1:N rápida com uma única imagem e sem prova de vida, projetada para sessões confiáveis de usuários ativos e fluxos de autenticação recorrente.

- Busca 1:N rápida em sessão ativa
- Sem sobrecarga de prova de vida

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | String da imagem facial em base64. Example: `<base64>`. |
| `os` | `string` | Yes | — | Origem da captura (`ANDROID`, `IOS` ou `DESKTOP`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `min_score` | `number` | Yes | — | Limite de correspondência (`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Modo do motor de busca (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | UUID `code` opcional da coleção para limitar a busca. Example: `<collection_uuid_code>`. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_uuid_code>",
  "os": "DESKTOP",
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200 OK

Correspondências de usuários ativos classificadas, acima de min_score.

```json
{
  "id": "SAU01",
  "data": [
    {
      "id": "person_id",
      "score": 0.93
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
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## Notas

- Nenhuma prova de vida é realizada; use quando você já confiar no contexto da captura.
- Consulte [Requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search-active-user
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `image`, `os`, `min_score`, `search_mode`. Opcional: `collection_id`.
