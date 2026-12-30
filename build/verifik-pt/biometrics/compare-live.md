# Comparação facial (ao vivo)

> Comparação 1:1 com captura ao vivo e limite de prova de vida
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/compare-live/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-live`

Compare uma única imagem capturada ao vivo com uma galeria de imagens faciais de referência, aplicando à captura um limite configurável de prova de vida passiva.

- Comparação 1:1 + prova de vida combinadas
- PAD iBeta Nível 2

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | Uma única string de imagem em base64 da captura ao vivo. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | Array de strings de imagem em base64 para comparação. |
| `os` | `string` | Yes | — | Origem da captura (`DESKTOP`, `IOS`, `ANDROID`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `search_mode` | `string` | Yes | — | Modo do mecanismo de comparação (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `liveness_min_score` | `number` | Yes | — | Limite obrigatório de prova de vida passiva (`0.52`–`1.0`). Example: `0.65`. |
| `compare_min_score` | `number` | No | — | Limiar opcional de aprovação da comparação (`0.67`–`0.95`). Example: `0.8`. |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "os": "DESKTOP",
  "search_mode": "ACCURATE",
  "liveness_min_score": 0.65,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200 OK

Pontuação de comparação 1:1 junto com a avaliação passiva de prova de vida.

```json
{
  "id": "XYZ12",
  "data": {
    "score": 0.89,
    "liveness": {
      "liveness_score": 0.92,
      "min_score": 0.65,
      "passed": true
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409 Validation Error

```json
{
  "message": "\"liveness_min_score\" must be greater than or equal to 0.52",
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

## Requisitos da imagem

Regras mais rígidas de captura para prova de vida se aplicam ao quadro ao vivo `probe` (caixa do rosto `>= 224x224`, margem `>= 25px`, distância interpupilar `>= 80px`, inclinação/rotação `<= ±30°`). Consulte os [requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-live
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `probe` (string), `gallery` (`string[]`), `os`, `search_mode`, `liveness_min_score` (`0.52`–`1.0`). Opcional: `compare_min_score` (`0.67`–`0.95`).
