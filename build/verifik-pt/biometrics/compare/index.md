# Comparação facial

> Comparação facial 1:1 para verificar a identidade
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/compare/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare`

Compare uma imagem facial com uma ou mais imagens faciais de uma galeria (por exemplo, selfie e retrato do documento de identidade) e receba uma pontuação de similaridade normalizada.

- Correspondência facial 1:1
- Modos FAST e ACCURATE

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string[]` | Yes | — | Array com pelo menos uma string de imagem facial em base64 puro. |
| `gallery` | `string[]` | Yes | — | Array de strings de imagem facial em base64 puro com as quais comparar. |
| `search_mode` | `string` | Yes | — | Modo do mecanismo: velocidade ou precisão (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `compare_min_score` | `number` | No | `0.85` | Limite de aprovação para a pontuação de comparação (`0.67`–`0.95`). Example: `0.85`. |

### Example Request Body

```json
{
  "probe": [
    "<base64>"
  ],
  "gallery": [
    "<base64>",
    "<base64>"
  ],
  "search_mode": "ACCURATE",
  "compare_min_score": 0.85
}
```

### Sample Responses

#### 200 OK

Pontuação de similaridade 1:1 retornada no envelope certificado da Verifik.

```json
{
  "id": "AB12C",
  "data": {
    "score": 0.91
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

## Limiares de correspondência facial

| Contexto | Valores típicos / permitidos |
| --- | --- |
| Padrão do SmartEnroll hospedado / fluxo de projeto | **`0.85`** (`compareMinScore`) |
| Intervalo permitido no SmartEnroll hospedado / fluxo de projeto | **`0.65`–`0.95`** |
| API direta (`compare_min_score`) | **`0.67`–`0.95`** (padrão `0.85` se omitido) |

Retratos impressos em documentos costumam ter pontuação mais baixa contra selfies ao vivo do que comparações entre duas imagens ao vivo. Consulte [Requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements).

## Notas

- `probe` e `gallery` devem ser strings base64; imagens com menos de cerca de 100 caracteres retornam `412:only_images_in_base64`.
- O `cropFace` no lado do servidor não é compatível com os endpoints de comparação.
- Para ler um resultado de comparação facial do SmartEnroll, use [`GET /v2/app-registrations/:id?populates[]=compareFaceVerification`](/verifik-pt/resources/app-registrations/retrieve-an-app-registration).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `probe` (`string[]`), `gallery` (`string[]`), `search_mode` (`FAST` | `ACCURATE`). Opcional: `compare_min_score` (`0.67`–`0.95`).
