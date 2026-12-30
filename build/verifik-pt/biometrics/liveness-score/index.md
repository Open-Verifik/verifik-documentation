# Pontuação de prova de vida

> Pontuação de prova de vida para uma única imagem facial (API pública estável)
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/liveness-score/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness-score`

Retorna uma pontuação de prova de vida passiva com detecção de ataques de apresentação (PAD) em uma única imagem e o resultado aprovado/reprovado, usando a tecnologia biométrica da Verifik com certificação iBeta Level 2.

- Certificação iBeta Nível 2
- PAD ISO 30107 Níveis 1 e 2
- Mesma cobrança de AppFeature que /liveness

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | Origem da captura (`DESKTOP`, `IOS`, `ANDROID`). Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Dados da imagem em Base64 (data URI ou base64 puro) ou URL `https` (baixada e convertida internamente). Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | Coleção opcional a associar à tentativa de prova de vida. |
| `liveness_min_score` | `number` | No | `0.6` | Limite de aprovação/reprovação (`liveness_score > min_score`). Example: `0.6`. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200 OK

Pontuação de prova de vida facial passiva e decisão de aprovação/reprovação.

```json
{
  "id": "JQ4RM",
  "data": {
    "passed": true,
    "min_score": 0.6,
    "liveness_score": 0.98
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

## vs `/liveness`

| | `POST .../liveness` | `POST .../liveness-score` |
| --- | --- | --- |
| Uso | Prova de vida padrão | Resposta de prova de vida focada na pontuação |
| Cobrança | AppFeature de prova de vida | Mesmo AppFeature de prova de vida (caminho reescrito para os créditos) |
| Corpo | `os`, `image`, opcionais: `collection_id`, `liveness_min_score` | Igual |

## Requisitos da imagem

A imagem deve conter um único rosto totalmente visível, com caixa do rosto de pelo menos `224x224` pixels, margem de pelo menos 25 pixels, pelo menos 80 pixels entre as pupilas e no máximo ±30° de inclinação ou rotação. Consulte os [requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/liveness-score
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `os`, `image`. Opcional: `collection_id`, `liveness_min_score` (padrão `0.6`).
