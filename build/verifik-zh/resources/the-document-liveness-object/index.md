# Document Liveness 对象

> Verifik 证件活体检测 API 返回的 Document Liveness 对象的完整逐字段模式。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/the-document-liveness-object/

Document Liveness 对象表示通过 [`POST /v2/document-liveness`](/verifik-zh/resources/create-a-document-liveness) 对身份证件图像执行真实性与篡改验证的完整结果。它包括各流水线的活体分数和校准概率（`1` = 真实实体证件，`0` = 呈现攻击或篡改）、校准阈值、图像质量提示警告、总体 `isLive` 判定、`decisionConfidence`、`chargesCount`，以及可选的 AI `forensicAnalysis` 报告。

## 属性

### 标识符与存储

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `_id` | `string` | 证件活体检测记录的唯一 24 位 MongoDB ObjectId。 |
| `client` | `string \| object` | 所属客户端 ID（通过 `populates[]=client` 请求时为展开的客户端对象）。 |
| `appRegistration` | `string \| object` | 对关联的 SmartEnroll `AppRegistration` 的可选引用。 |
| `documentValidation` | `string` | 对关联的 `DocumentValidation` 记录的可选引用（提供 `documentValidationId` 时设置）。 |
| `imageSaved` | `boolean` | 当请求了 `saveImage: true` 且客户端的数据保留策略允许时，为 `true`。 |
| `imageUrl` | `string \| null` | 已保存证件图像的限时预签名 URL（当 `imageSaved` 为 `true` 时）；否则为 `null`。 |

### 总体判定与计费

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `isLive` | `boolean` | 总体真实性判定。**仅当**每条已启用的流水线均达到或超过其配置的校准阈值时才为 `true`。 |
| `aggregatedScore` | `number` | 所有已启用流水线中的最低活体概率（`0`–`1`，四舍五入到 4 位小数）。 |
| `chargesCount` | `number` | 此次检查计费的已启用检测流水线数量（`1`–`4`）。出现在 `POST` 响应中。 |
| `aggregateWarnings` | `string[]` | 整个检查中去重后的提示警告：`DOCUMENT_CROPPED`、`COLORLESS_DOCUMENT` 和/或 `FORENSIC_REPORT_UNAVAILABLE`。 |

### 各检测流程的配置与分数

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `validateScreenReplay` | `boolean` | 是否启用了屏幕翻拍检测。 |
| `validatePrintedCopy` | `boolean` | 是否启用了打印副本检测。 |
| `validatePortraitSubstitution` | `boolean` | 是否启用了人像替换检测。 |
| `validateDigitalManipulation` | `boolean` | 是否启用了数字篡改检测。 |
| `sreenReplayCalibration` | `string` | 应用于屏幕翻拍的校准（`SOFT`、`REGULAR`、`HARD`）。以旧模式键存储；`POST` 同时接受规范的 `screenReplayCalibration` 和 `sreenReplayCalibration`。 |
| `printedCopyCalibration` | `string` | 应用于打印件的校准（`SOFT`、`REGULAR`、`HARD`）。 |
| `portraitSubstitutionCalibration` | `string` | 应用于肖像替换的校准（`SOFT`、`REGULAR`、`HARD`）。 |
| `digitalManipulationCalibration` | `string` | 应用于数字篡改的校准（`SOFT`、`REGULAR`、`HARD`）。 |
| `ignoreDocumentCroppedValidation` | `boolean` | 是否抑制了 `DOCUMENT_CROPPED` 警告。 |
| `ignoreColourLessValidation` | `boolean` | 是否抑制了 `COLORLESS_DOCUMENT` 警告。 |
| `screenReplayScore` / `screenReplayProbability` | `number` | 启用时屏幕翻拍的活体分数/概率（`0`–`1`）。为保持向后兼容，除规范的 `screenReplayScore` 外，还同时提供旧别名 `sreenReplayScore`。 |
| `printedCopyScore` / `printedCopyProbability` | `number` | 启用时打印件的活体分数/概率（`0`–`1`）。 |
| `portraitSubstitutionScore` / `portraitSubstitutionProbability` | `number` | 启用时肖像替换的活体分数/概率（`0`–`1`）。 |
| `digitalManipulationScore` / `digitalManipulationProbability` | `number` | 启用时数字篡改的活体分数/概率（`0`–`1`）。 |
| `*Warnings` | `string[]` | 各检测流程的警告数组（`screenReplayWarnings`、`printedCopyWarnings`、`portraitSubstitutionWarnings`、`digitalManipulationWarnings`）。 |
| `*Errors` | `string[]` | 各流水线的错误数组（`screenReplayErrors`、`printedCopyErrors`、`portraitSubstitutionErrors`、`digitalManipulationErrors`）。 |

### 置信度、取证分析与原始明细

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `decisionConfidence` | `object` | 每条已启用流水线（`screenReplay`、`printedCopy`、`portraitSubstitution`、`digitalManipulation`）的校准置信度（`0`–`1`），以及 `overall`（最低置信度）。 |
| `forensicAnalysis` | `object \| null` | 当 `includeForensicReport: true` 时出现：`{ summary, suspiciousRegions: [{ region, finding, severity }], visualIndicators: string[], recommendation: "APPROVE" \| "REVIEW" \| "REJECT" }`。如果未请求或发生软失败（`FORENSIC_REPORT_UNAVAILABLE`），则为 `null`。 |
| `rawResponse` | `object` | `POST` 响应中返回的各流水线标准化明细：`pipeline_results[]`（带版本的 `pipeline_name` 值：`screen-replay_2024-09`、`printed-copy_2024-09`、`portrait-substitution_2024-09`、`digital-manipulation_2025-02`，以及 `liveness_score`、`liveness_probability`、`fraud_probability`、`confidence`、`calibration`、`threshold`、`is_live`、`image_quality_warnings`、`status`）、`charges_count`、`aggregate_liveness_probability`、`aggregate_is_live`、`aggregate_image_quality_warnings`，以及沙盒模式下的 `sandbox: true`。 |
| `createdAt` / `updatedAt` | `string` | ISO 8601 时间戳。 |

## 对象示例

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
