# Detecção facial

> Detecte rostos com POST /v2/face-recognition/face-validation. image é obrigatória. Os padrões são min_score 0.5 e search_mode FAST.
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/face-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/face-validation`

Leia primeiro face_count. Cada item de faces tem score e bbox. imageDimensions é a largura e a altura decodificadas. engine nomeia o detector.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Imagem do rosto em base64 ou data URI. Obrigatória. Example: `data:image/jpeg;base64,AAAA`. |
| `minscore` | `number` | No | `.` | Opcional. Esta rota o deixa em 0.5 por padrão. |
| `searchmode` | `string` | No | `.` | Opcional. Esta rota o deixa em FAST por padrão. O outro valor é ACCURATE. |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,AAAA"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "face_count": 1,
    "faces": [
      {
        "score": 0.97,
        "bbox": [
          80,
          60,
          280,
          320
        ]
      }
    ],
    "imageDimensions": {
      "width": 640,
      "height": 480
    },
    "engine": "insightface"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parâmetro ausente)

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

#### 404 (Não encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Não autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Fonte indisponível)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**Detecção facial** é `POST /v2/face-recognition/face-validation`, um alias do motor de detecção. `image` é obrigatória. Se os omitir, esta rota põe `min_score` em `0.5` e `search_mode` em `FAST`. A carga real é `face_count`, `faces` (cada um com `score` e `bbox`), `imageDimensions` e `engine`.

## O que a chamada devolve

- `face_count`
- `faces[].score` e `faces[].bbox`
- `imageDimensions` e `engine`

## Casos de uso

- Conte rostos antes da prova de vida.
- Leia a caixa do rosto principal.
- Use a pontuação e o modo padrão se só tiver a imagem.

---

## Referência da API

### Notas

- `image` é o único campo obrigatório.
- Um `min_score` omitido vira `0.5` e um `search_mode` omitido vira `FAST`.
- A resposta usa `bbox`, não um objeto de pontos separado.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | Somente `image` | 200 com face_count, faces, imageDimensions e engine. |
| Valor obrigatório ausente | Omita `image` | 409 MissingParameter. |
| Valor desconhecido | `min_score: 0.8`, `search_mode: "ACCURATE"` | 200 com a pontuação e o modo enviados. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/face-validation
```

- Body params: `image`, `minscore`, `searchmode`
