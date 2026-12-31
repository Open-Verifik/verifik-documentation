# 创建证件活体检测验证

> 通过 POST /v2/document-liveness 实时检测证件呈现攻击（屏幕翻拍、打印件、肖像替换、数字篡改），并可选择进行 AI 取证分析。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-document-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/document-liveness`

使用屏幕翻拍、打印件、肖像替换和数字篡改流水线的任意组合评估单张身份证件图像，各流水线具有独立的 SOFT / REGULAR / HARD 阈值，并可选择生成结构化的 AI forensicAnalysis 报告。

- 若无法连接数据源，则退还额度
- 取证报告：不另收费
- 启用全部 4 条流水线时每份证件 $0.24（标价）→ 企业版 $0.04

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Document photo as raw Base64, `data:image/...;base64,...` data URI, or allowlisted Verifik HTTPS URL (`cdn.verifik.co`, `storage.verifik.co`, Verifik Spaces). Max **8 MB** (`JPEG`, `PNG`, `WebP`, `HEIC`). Example: `<base64-or-allowlisted-https-url>`. |
| `validateScreenReplay` | `boolean` | Conditional | `false` | 检测翻拍屏幕、显示器、平板电脑或智能手机的照片。 |
| `validatePrintedCopy` | `boolean` | Conditional | `false` | 检测复印件和打印复制品。 |
| `validatePortraitSubstitution` | `boolean` | Conditional | `false` | 检测实体粘贴或数字替换的肖像。 |
| `validateDigitalManipulation` | `boolean` | Conditional | `false` | 检测经过编辑的文本字段、克隆的背景和合成模板。 |
| `screenReplayCalibration` | `string` | No | `REGULAR` | Threshold for Screen Replay (`SOFT >= 0.35`, `REGULAR >= 0.50`, `HARD >= 0.70`). Legacy alias `sreenReplayCalibration` is also accepted. Values: `SOFT`, `REGULAR`, `HARD`. |
| `printedCopyCalibration` | `string` | No | `REGULAR` | 打印件的阈值（`0.35` / `0.50` / `0.70`）。 Values: `SOFT`, `REGULAR`, `HARD`. |
| `portraitSubstitutionCalibration` | `string` | No | `REGULAR` | 肖像替换的阈值（`0.35` / `0.50` / `0.70`）。 Values: `SOFT`, `REGULAR`, `HARD`. |
| `digitalManipulationCalibration` | `string` | No | `REGULAR` | 数字篡改的阈值（`0.35` / `0.50` / `0.70`）。 Values: `SOFT`, `REGULAR`, `HARD`. |
| `ignoreDocumentCroppedValidation` | `boolean` | No | `false` | 抑制提示性 `DOCUMENT_CROPPED` 警告。 |
| `ignoreColourLessValidation` | `boolean` | No | `false` | 抑制提示性 `COLORLESS_DOCUMENT` 警告。 |
| `includeForensicReport` | `boolean` | No | `false` | Include a structured `forensicAnalysis` report (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) at no extra fee. Increases typical latency from `~1s` to `~6s`. |
| `saveImage` | `boolean` | No | `false` | Persist the submitted image in private storage (uploaded only on success, governed by Data Retention policy). |
| `documentValidationId` | `string` | No | — | 要与此活体检测关联的 24 位十六进制 `DocumentValidation` ID（可选，须归您的租户所有）。 |

四个 `validate*` 参数中至少有一个必须为 `true`，否则 API 会返回 `409 Conflict`。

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

通过全部 4 条流水线的真实实体身份证件，附 AI 取证分析。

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

检测到屏幕翻拍呈现攻击，并高亮显示可疑区域。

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

校验错误或载荷大小错误（从不计费）。

```json
{
  "code": "PayloadTooLarge",
  "message": "IMAGE_TOO_LARGE"
}
```

#### 503 Unavailable

上游服务暂时不可用或超出 25 秒时限（从不计费）。

```json
{
  "code": "ServiceUnavailable",
  "message": "document_liveness_unavailable"
}
```

## 定价与可靠性

- **计费**：每份证件统一价格，涵盖全部四条流水线（标价 `$0.24`，SmartEnterprise 低至 `$0.04`）。每条启用的流水线收取其四分之一。`includeForensicReport: true` 不单独收费。请参阅[定价与可靠性](/verifik-zh/resources/document-liveness/capture-pricing-and-reliability)。
- **检查无法运行时退还额度**：如果 Verifik 无法查询主数据源（校验错误 `4xx`、`503` 或 25 秒超时），额度将被退还，因此该次调用费用为 `$0`。一旦已向数据源请求检查，则会扣除额度。

## 错误参考

| HTTP 状态 | `code` | 典型 `message` | 含义与处理 | 是否计费 |
| :--- | :--- | :--- | :--- | :--- |
| `400` | `BadRequest` | `INVALID_IMAGE_FORMAT` / `invalid_image_url` / `image_fetch_failed` | 图像字节不受支持、URL 不在白名单内，或获取 URL 超过 10 秒上限。 | No |
| `401` | `Unauthorized` | `Authentication required` | Bearer 令牌缺失或无效。 | No |
| `403` | `Forbidden` | `forbidden` | 令牌或员工没有证件活体检测的权限。 | No |
| `409` | `Conflict` | `At least one validation must be selected` / `insufficient_credits` | 请启用至少一个 `validate*` 标志，或为账户/团队充值额度。 | No |
| `413` | `PayloadTooLarge` | `IMAGE_TOO_LARGE` | 解码后的图像超过 `8 MB` 限制。请在发送前调整大小或压缩。 | No |
| `422` | `UnprocessableEntity` | `document_liveness_input_blocked` | 由于安全/内容限制，无法处理所提交的图像。 | No |
| `503` | `ServiceUnavailable` | `document_liveness_unavailable` | 上游服务暂时性错误或超出 25 秒时限。可以使用退避策略安全重试。 | No |

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/document-liveness
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`image`（Base64 / 数据 URI / 白名单内的 Verifik HTTPS URL，最大 8 MB），以及 `validateScreenReplay`、`validatePrintedCopy`、`validatePortraitSubstitution`、`validateDigitalManipulation` 中的至少一个。
- 可选校准（`SOFT` | `REGULAR` | `HARD`，默认 `REGULAR`）：`screenReplayCalibration`、`printedCopyCalibration`、`portraitSubstitutionCalibration`、`digitalManipulationCalibration`。
- 可选标志：`ignoreDocumentCroppedValidation`、`ignoreColourLessValidation`、`includeForensicReport`、`saveImage`、`documentValidationId`。
