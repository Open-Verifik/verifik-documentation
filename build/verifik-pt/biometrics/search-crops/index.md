# Busca facial 1:N (recortes)

> Busca 1:N otimizada para recortes pequenos de rosto (ex.: máx. ~120×120)
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/search-crops/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search/crops`

Identificação facial 1:N ajustada especificamente para recortes fechados de rosto (cerca de 120×120) produzidos por pipelines de detecção ou câmeras de baixa resolução. Aceita recortes em Base64 ou URLs de imagem HTTPS.

- Ajustada para recortes fechados de rosto (~120×120)
- Aceita Base64 ou URLs HTTPS

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | Recortes de rosto em Base64 e/ou URLs de imagem HTTPS da mesma pessoa. |
| `min_score` | `number` | Yes | — | Limite de correspondência (`0.5`–`1.0`). Example: `0.7`. |
| `search_mode` | `string` | Yes | — | Modo do motor de busca (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `collection_id` | `string` | No | — | UUID `code` da coleção, opcional. Example: `<collection_uuid_code>`. |
| `max_results` | `number` | No | `10` | Número máximo de resultados a retornar (até `100`). |

### Example Request Body

```json
{
  "images": [
    "<base64-small>"
  ],
  "collection_id": "<collection_uuid_code>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200 OK

Pessoas candidatas ordenadas por correspondência com o recorte do rosto.

```json
{
  "id": "SC01",
  "data": [
    {
      "id": "person_id",
      "name": "John Doe",
      "score": 0.91,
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

## Documentação relacionada

1. **[Busca facial (1:N)](/verifik-pt/biometrics/search)** — busca padrão em galeria com imagens faciais completas (`min_score` `0.2`–`1`).
2. **[Busca facial 1:N (ao vivo)](/verifik-pt/biometrics/search-live-face)** — prova de vida na imagem probe e, em seguida, busca 1:N.
3. **[Busca facial 1:N (usuário ativo)](/verifik-pt/biometrics/search-active-user)** — busca 1:N sem prova de vida para sessões ativas.
4. **[Verificar rosto (1:1)](/verifik-pt/biometrics/verify-face)** — compare recortes ou imagens com o ID de uma pessoa já cadastrada.
5. **[Detecção facial](/verifik-pt/biometrics/face-validation)** — detecte rostos em uma imagem antes de chamar a busca.
6. **[Listar todas as pessoas](/verifik-pt/resources/list-all-persons)** — consulte as pessoas cadastradas e os metadados do seu cliente.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search/crops
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `images`, `min_score` (`0.5`–`1.0`), `search_mode`. Opcional: `collection_id`, `max_results`.
