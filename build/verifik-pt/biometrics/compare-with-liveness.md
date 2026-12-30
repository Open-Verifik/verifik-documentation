# Comparação com prova de vida (sequencial)

> Comparação 1:1 com prova de vida e limites
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/compare-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-with-liveness`

Executa primeiro a comparação facial 1:1 e, se compare_min_score for atingido (ou omitido), executa em seguida a prova de vida passiva na imagem probe. A galeria aceita URLs HTTPS.

- Comparação → prova de vida em sequência
- A galeria aceita Base64 ou URLs HTTPS

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | String de imagem em base64 da captura ao vivo. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | Array de strings de imagem em base64 ou URLs `https` (baixadas e convertidas internamente). |
| `search_mode` | `string` | Yes | — | Modo do mecanismo de comparação (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | No | `0.6` | Limiar de prova de vida passiva. Example: `0.6`. |
| `compare_min_score` | `number` | No | — | Limite de comparação opcional (`0.67`–`0.95`). O padrão do SmartEnroll hospedado é `0.85`. |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "search_mode": "FAST",
  "liveness_min_score": 0.6,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200 OK

Resultados combinados de comparação e prova de vida.

```json
{
  "id": "CWL01",
  "data": {
    "comparison": {
      "score": 0.88
    },
    "liveness": {
      "liveness_score": 0.91,
      "min_score": 0.6,
      "passed": true
    }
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
  "message": "\"search_mode\" is required",
  "code": "MissingParameter"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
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

- A comparação é executada primeiro; a prova de vida é executada em `probe` quando `compare_min_score` é atingido ou omitido.
- `gallery` aceita URLs `https` e as baixa/converte internamente.
- Consulte os [requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements) para ver as orientações de captura.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-with-liveness
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `probe`, `gallery`, `search_mode`. Opcional: `liveness_min_score` (padrão `0.6`), `compare_min_score` (`0.67`–`0.95`).
