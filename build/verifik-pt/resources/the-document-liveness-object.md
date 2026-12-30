# O objeto Document Liveness

> Schema completo, campo a campo, do objeto Document Liveness retornado pela API de Vivacidade de documentos da Verifik.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-document-liveness-object/

O objeto Document Liveness representa o resultado completo das validações de autenticidade e adulteração realizadas em uma imagem de documento de identidade via [`POST /v2/document-liveness`](/verifik-pt/resources/create-a-document-liveness). Ele inclui pontuações de vivacidade e probabilidades calibradas por pipeline (`1` = documento físico autêntico, `0` = ataque de apresentação ou adulteração), limiares de calibração, avisos orientativos de qualidade da imagem, veredito geral `isLive`, `decisionConfidence`, `chargesCount` e um relatório `forensicAnalysis` por IA opcional.

## Atributos

### Identificadores e armazenamento

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `_id` | `string` | ObjectId único do MongoDB, com 24 caracteres, do registro de Vivacidade de documentos. |
| `client` | `string \| object` | ID do cliente proprietário (ou objeto client populado quando solicitado via `populates[]=client`). |
| `appRegistration` | `string \| object` | Referência opcional a um `AppRegistration` do SmartEnroll associado. |
| `documentValidation` | `string` | Referência opcional a um registro `DocumentValidation` vinculado (definida quando `documentValidationId` é informado). |
| `imageSaved` | `boolean` | `true` quando `saveImage: true` foi solicitado e permitido pela política de retenção de dados do cliente. |
| `imageUrl` | `string \| null` | URL pré-assinada de validade limitada da imagem do documento salva (quando `imageSaved` é `true`); caso contrário, `null`. |

### Veredito geral e cobrança

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `isLive` | `boolean` | Veredito geral de autenticidade. `true` **somente** quando todos os pipelines habilitados atingem ou superam o limiar de calibração configurado. |
| `aggregatedScore` | `number` | Menor probabilidade de vivacidade entre todos os pipelines habilitados (`0`–`1`, arredondada para 4 casas decimais). |
| `chargesCount` | `number` | Quantidade de pipelines de detecção habilitados cobrados nesta verificação (`1`–`4`). Presente nas respostas de `POST`. |
| `aggregateWarnings` | `string[]` | Avisos orientativos da verificação, sem duplicatas: `DOCUMENT_CROPPED`, `COLORLESS_DOCUMENT` e/ou `FORENSIC_REPORT_UNAVAILABLE`. |

### Configuração e pontuações por pipeline

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `validateScreenReplay` | `boolean` | Indica se a detecção de reprodução de tela estava ativada. |
| `validatePrintedCopy` | `boolean` | Indica se a detecção de cópia impressa estava ativada. |
| `validatePortraitSubstitution` | `boolean` | Indica se a detecção de substituição de retrato estava ativada. |
| `validateDigitalManipulation` | `boolean` | Indica se a detecção de manipulação digital estava ativada. |
| `sreenReplayCalibration` | `string` | Calibração aplicada à reprodução de tela (`SOFT`, `REGULAR`, `HARD`). Armazenada na chave de schema antiga; `POST` aceita o canônico `screenReplayCalibration` e também `sreenReplayCalibration`. |
| `printedCopyCalibration` | `string` | Calibração aplicada à cópia impressa (`SOFT`, `REGULAR`, `HARD`). |
| `portraitSubstitutionCalibration` | `string` | Calibração aplicada à substituição de retrato (`SOFT`, `REGULAR`, `HARD`). |
| `digitalManipulationCalibration` | `string` | Calibração aplicada à manipulação digital (`SOFT`, `REGULAR`, `HARD`). |
| `ignoreDocumentCroppedValidation` | `boolean` | Indica se os avisos `DOCUMENT_CROPPED` foram suprimidos. |
| `ignoreColourLessValidation` | `boolean` | Indica se os avisos `COLORLESS_DOCUMENT` foram suprimidos. |
| `screenReplayScore` / `screenReplayProbability` | `number` | Pontuação/probabilidade de vivacidade (`0`–`1`) para reprodução de tela, quando habilitada. O canônico `screenReplayScore` é exposto junto com o alias antigo `sreenReplayScore` para retrocompatibilidade. |
| `printedCopyScore` / `printedCopyProbability` | `number` | Pontuação/probabilidade de vivacidade (`0`–`1`) para cópia impressa, quando habilitada. |
| `portraitSubstitutionScore` / `portraitSubstitutionProbability` | `number` | Pontuação/probabilidade de vivacidade (`0`–`1`) para substituição de retrato, quando habilitada. |
| `digitalManipulationScore` / `digitalManipulationProbability` | `number` | Pontuação/probabilidade de vivacidade (`0`–`1`) para manipulação digital, quando habilitada. |
| `*Warnings` | `string[]` | Arrays de avisos por pipeline (`screenReplayWarnings`, `printedCopyWarnings`, `portraitSubstitutionWarnings`, `digitalManipulationWarnings`). |
| `*Errors` | `string[]` | Arrays de erros por pipeline (`screenReplayErrors`, `printedCopyErrors`, `portraitSubstitutionErrors`, `digitalManipulationErrors`). |

### Confiança, análise forense e detalhamento bruto

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `decisionConfidence` | `object` | Confiança calibrada (`0`–`1`) de cada pipeline habilitado (`screenReplay`, `printedCopy`, `portraitSubstitution`, `digitalManipulation`), além de `overall` (menor confiança). |
| `forensicAnalysis` | `object \| null` | Presente quando `includeForensicReport: true`: `{ summary, suspiciousRegions: [{ region, finding, severity }], visualIndicators: string[], recommendation: "APPROVE" \| "REVIEW" \| "REJECT" }`. É `null` se não for solicitado ou em caso de falha parcial (`FORENSIC_REPORT_UNAVAILABLE`). |
| `rawResponse` | `object` | Detalhamento normalizado por pipeline retornado nas respostas de `POST`: `pipeline_results[]` (com valores versionados de `pipeline_name`: `screen-replay_2024-09`, `printed-copy_2024-09`, `portrait-substitution_2024-09`, `digital-manipulation_2025-02`, além de `liveness_score`, `liveness_probability`, `fraud_probability`, `confidence`, `calibration`, `threshold`, `is_live`, `image_quality_warnings`, `status`), `charges_count`, `aggregate_liveness_probability`, `aggregate_is_live`, `aggregate_image_quality_warnings` e `sandbox: true` no modo sandbox. |
| `createdAt` / `updatedAt` | `string` | Datas e horas em ISO 8601. |

## Exemplo de objeto

```json
{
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
  "portraitSubstitutionCalibration": "REGULAR",
  "digitalManipulationCalibration": "REGULAR",
  "ignoreDocumentCroppedValidation": false,
  "ignoreColourLessValidation": false,
  "screenReplayScore": 0.9412,
  "screenReplayProbability": 0.9412,
  "screenReplayWarnings": [],
  "screenReplayErrors": [],
  "printedCopyScore": 0.7764,
  "printedCopyProbability": 0.7764,
  "printedCopyWarnings": [],
  "printedCopyErrors": [],
  "portraitSubstitutionScore": 0.9688,
  "portraitSubstitutionProbability": 0.9688,
  "portraitSubstitutionWarnings": [],
  "portraitSubstitutionErrors": [],
  "digitalManipulationScore": 0.9521,
  "digitalManipulationProbability": 0.9521,
  "digitalManipulationWarnings": [],
  "digitalManipulationErrors": [],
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
    "summary": "Document shows natural physical surface texture and intact portrait edges with no screen moire or digital splice artifacts.",
    "suspiciousRegions": [],
    "visualIndicators": [
      "Consistent typography and baseline alignment",
      "Natural polycarbonate specular response"
    ],
    "recommendation": "APPROVE"
  },
  "rawResponse": {
    "pipeline_results": [
      {
        "pipeline_name": "screen-replay_2024-09",
        "liveness_score": 0.9412,
        "liveness_probability": "0.9412",
        "fraud_probability": "0.0588",
        "confidence": 0.9412,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "printed-copy_2024-09",
        "liveness_score": 0.7764,
        "liveness_probability": "0.7764",
        "fraud_probability": "0.2236",
        "confidence": 0.8841,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "portrait-substitution_2024-09",
        "liveness_score": 0.9688,
        "liveness_probability": "0.9688",
        "fraud_probability": "0.0312",
        "confidence": 0.9688,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "digital-manipulation_2025-02",
        "liveness_score": 0.9521,
        "liveness_probability": "0.9521",
        "fraud_probability": "0.0479",
        "confidence": 0.9521,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      }
    ],
    "charges_count": 4,
    "aggregate_liveness_probability": "0.7764",
    "aggregate_is_live": true,
    "aggregate_image_quality_warnings": []
  },
  "createdAt": "2026-12-08T17:30:00.000Z",
  "updatedAt": "2026-12-08T17:30:00.000Z"
}
```
