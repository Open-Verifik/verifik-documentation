# Criar uma validação de Vivacidade de documentos

> Execute em tempo real a detecção de ataques de apresentação em documentos (reprodução de tela, cópia impressa, substituição de retrato, manipulação digital) e, opcionalmente, análise forense por IA via POST /v2/document-liveness.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-document-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/document-liveness`

Avalia uma única imagem de documento de identidade com qualquer combinação dos pipelines de Reprodução de tela, Cópia impressa, Substituição de retrato e Manipulação digital, com limiares SOFT / REGULAR / HARD independentes e um relatório forensicAnalysis estruturado por IA opcional.

- Créditos devolvidos se a fonte não puder ser acessada
- Relatório forense: sem cobrança separada
- $0.24 por documento com os 4 pipelines (preço de tabela) → $0.04 no enterprise

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Document photo as raw Base64, `data:image/...;base64,...` data URI, or allowlisted Verifik HTTPS URL (`cdn.verifik.co`, `storage.verifik.co`, Verifik Spaces). Max **8 MB** (`JPEG`, `PNG`, `WebP`, `HEIC`). Example: `<base64-or-allowlisted-https-url>`. |
| `validateScreenReplay` | `boolean` | Conditional | `false` | Detectar fotografias de telas, monitores, tablets ou smartphones. |
| `validatePrintedCopy` | `boolean` | Conditional | `false` | Detectar fotocópias e reproduções impressas. |
| `validatePortraitSubstitution` | `boolean` | Conditional | `false` | Detectar retratos colados fisicamente ou trocados digitalmente. |
| `validateDigitalManipulation` | `boolean` | Conditional | `false` | Detectar campos de texto editados, fundos clonados e modelos sintéticos. |
| `screenReplayCalibration` | `string` | No | `REGULAR` | Threshold for Screen Replay (`SOFT >= 0.35`, `REGULAR >= 0.50`, `HARD >= 0.70`). Legacy alias `sreenReplayCalibration` is also accepted. Values: `SOFT`, `REGULAR`, `HARD`. |
| `printedCopyCalibration` | `string` | No | `REGULAR` | Limiar para cópia impressa (`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `portraitSubstitutionCalibration` | `string` | No | `REGULAR` | Limiar para substituição de retrato (`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `digitalManipulationCalibration` | `string` | No | `REGULAR` | Limiar para manipulação digital (`0.35` / `0.50` / `0.70`). Values: `SOFT`, `REGULAR`, `HARD`. |
| `ignoreDocumentCroppedValidation` | `boolean` | No | `false` | Suprime os avisos informativos `DOCUMENT_CROPPED`. |
| `ignoreColourLessValidation` | `boolean` | No | `false` | Suprime os avisos informativos `COLORLESS_DOCUMENT`. |
| `includeForensicReport` | `boolean` | No | `false` | Include a structured `forensicAnalysis` report (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) at no extra fee. Increases typical latency from `~1s` to `~6s`. |
| `saveImage` | `boolean` | No | `false` | Persist the submitted image in private storage (uploaded only on success, governed by Data Retention policy). |
| `documentValidationId` | `string` | No | — | ID `DocumentValidation` opcional de 24 caracteres hexadecimais (pertencente à sua conta) ao qual vincular esta verificação de vivacidade. |

Pelo menos um dos quatro parâmetros `validate*` deve ser `true`; caso contrário, a API retorna `409 Conflict`.

### Example Request Body

```json
{
  "image": "<base64-or-allowlisted-https-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "REGULAR",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD",
  "includeForensicReport": true,
  "saveImage": false
}
```

### Sample Responses

#### 200 OK (Live)

Documento de identidade físico genuíno aprovado nos 4 pipelines, com análise forense por IA.

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "sreenReplayCalibration": "REGULAR",
    "printedCopyCalibration": "REGULAR",
    "portraitSubstitutionCalibration": "HARD",
    "digitalManipulationCalibration": "HARD",
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "Document exhibits natural physical card texture, consistent field typography, and an intact portrait region with no signs of screen replay or digital tampering.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Natural surface specular response",
        "Uniform typography and baseline alignment"
      ],
      "recommendation": "APPROVE"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 OK (Spoof)

Ataque de apresentação por reprodução de tela detectado, com regiões suspeitas destacadas.

```json
{
  "id": "DL9X3",
  "data": {
    "_id": "69001b0d3440483cbaae2d69",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.085,
    "printedCopyProbability": 0.842,
    "portraitSubstitutionProbability": 0.911,
    "digitalManipulationProbability": 0.887,
    "isLive": false,
    "aggregatedScore": 0.085,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.962,
      "printedCopy": 0.891,
      "portraitSubstitution": 0.914,
      "digitalManipulation": 0.889,
      "overall": 0.889
    },
    "forensicAnalysis": {
      "summary": "Visible RGB moire interference and dark display bezel along the upper border indicate a photograph of an electronic screen rather than a physical ID card.",
      "suspiciousRegions": [
        {
          "region": "Upper border",
          "finding": "Visible LCD bezel and backlit glow",
          "severity": "HIGH"
        },
        {
          "region": "Card background",
          "finding": "Repeating diagonal subpixel moire grid",
          "severity": "HIGH"
        }
      ],
      "visualIndicators": [
        "LCD subpixel moire grid",
        "Monitor bezel visible at top edge"
      ],
      "recommendation": "REJECT"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:31 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 413 / 409 / 400

Erro de validação ou de tamanho do payload (nunca cobrado).

```json
{
  "code": "PayloadTooLarge",
  "message": "IMAGE_TOO_LARGE"
}
```

#### 503 Unavailable

Indisponibilidade temporária do serviço upstream ou prazo de 25 s excedido (nunca cobrado).

```json
{
  "code": "ServiceUnavailable",
  "message": "document_liveness_unavailable"
}
```

## Preços e confiabilidade

- **Cobrança**: um preço por documento com os quatro pipelines (`$0.24` na tabela, chegando a `$0.04` no SmartEnterprise). Cada pipeline habilitado custa um quarto dele. `includeForensicReport: true` não tem cobrança separada. Consulte [Preços e confiabilidade](/verifik-pt/resources/document-liveness/capture-pricing-and-reliability).
- **Créditos devolvidos quando a verificação não pode ser executada**: se a Verifik não conseguir consultar a fonte principal (erros de validação `4xx`, `503` ou o tempo limite de 25 s), os créditos são devolvidos e a chamada custa `$0`. Depois que a verificação é solicitada à fonte, os créditos são cobrados.

## Referência de erros

| Status HTTP | `code` | `message` típico | Significado e ação | Cobrado? |
| :--- | :--- | :--- | :--- | :--- |
| `400` | `BadRequest` | `INVALID_IMAGE_FORMAT` / `invalid_image_url` / `image_fetch_failed` | Bytes de imagem não suportados, URL fora da lista de permissões ou busca da URL acima do limite de 10 s. | No |
| `401` | `Unauthorized` | `Authentication required` | Token Bearer ausente ou inválido. | No |
| `403` | `Forbidden` | `forbidden` | O token ou membro da equipe não tem permissão para Vivacidade de documentos. | No |
| `409` | `Conflict` | `At least one validation must be selected` / `insufficient_credits` | Habilite pelo menos um sinalizador `validate*` ou recarregue os créditos da conta ou da equipe. | No |
| `413` | `PayloadTooLarge` | `IMAGE_TOO_LARGE` | A imagem decodificada excede o limite de `8 MB`. Redimensione ou comprima antes de enviar. | No |
| `422` | `UnprocessableEntity` | `document_liveness_input_blocked` | A imagem enviada não pôde ser processada devido a restrições de segurança ou de conteúdo. | No |
| `503` | `ServiceUnavailable` | `document_liveness_unavailable` | Erro temporário no serviço upstream ou prazo de 25 s excedido. É seguro tentar novamente com backoff. | No |

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/document-liveness
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `image` (Base64 / URI de dados / URL HTTPS da Verifik na lista de permissões, máx. 8 MB) e pelo menos um entre `validateScreenReplay`, `validatePrintedCopy`, `validatePortraitSubstitution`, `validateDigitalManipulation`.
- Calibração opcional (`SOFT` | `REGULAR` | `HARD`, padrão `REGULAR`): `screenReplayCalibration`, `printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`.
- Opções adicionais: `ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`, `includeForensicReport`, `saveImage`, `documentValidationId`.
