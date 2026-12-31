# Scan Prompt

> 面向法律证件、基于提示词的文本提取 OCR API
> Canonical docs: https://docs.verifik.co/verifik-zh/ocr-engines/scan-prompt/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt`

由提示词驱动的 AI OCR 提取，适用于身份证件和法律证件。自动检测证件类型，应用系统或自定义提示词模板，支持背面采集，并对哥伦比亚 CC 与 DRCC 不匹配的情况进行分类。

- 自定义提示词模板
- 证件自动分类

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64 编码的证件正面图像（数据 URI 或原始 Base64）或 HTTPS URL。 Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | 用于双面证件的可选背面图像。 |
| `documentType` | `string` | No | — | 请指定证件类型（例如 `CC`、`DRCC`、`DNI`），以便 AI 无需猜测即可验证和提取。 |
| `template` | `string` | No | — | 通过 `POST /v2/ocr/scan-prompt/template` 创建的 Scan Prompt 模板 ObjectId（24 位十六进制，可选）。 |
| `cropFace` | `boolean` | No | `false` | 传入 `true` 可从证件中裁剪出人像。 |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "cropFace": true,
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 OK

提取的结构化字段和验证元数据。

```json
{
  "id": "xjicp",
  "data": {
    "__v": 0,
    "_id": "64d3ed6aed1c7d7ea391e617",
    "url": "https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1691610471704-image.jpeg",
    "type": "ocr",
    "client": "64404b1f9856cc8cebd762e7",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "deleted": false,
    "createdAt": "2023-08-09T19:47:54.214Z",
    "updatedAt": "2023-08-09T19:47:54.214Z",
    "requires2FA": false,
    "documentType": "CUSTOM",
    "OCRExtraction": {
      "fullName": "Juan Miguel Rodríguez López",
      "lastName": "Rodríguez López",
      "firstName": "Juan Miguel",
      "documentNumber": "01101101 01100001"
    },
    "documentNumber": "01101101 01100001",
    "imageValidated": false,
    "validationMethod": "SCAN_GPT"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 9, 2023 7:47 PM"
  }
}
```

#### 404 Not Found

无法提取该证件。

```json
{
  "message": "Document not found",
  "code": "DOCUMENT_NOT_FOUND"
}
```

#### 409 MissingParameter

缺少必填的 image 参数。

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

## 功能

1. **AI 驱动的证件类型识别**：自动识别法律证件的类型。
2. **精准数据提取**：采用自研技术高精度提取相关信息。
3. **灵活的提示词模板**：使用预先设计的系统提示词，开箱即用、高效提取。用户还可以创建自定义模板来优化逻辑、调整提取字段，或通过添加/删除数据项来改进流程。

## 证件匹配

当 `documentType` 为 `CC`（哥伦比亚 cédula）或 `DRCC`（哥伦比亚驾照）时，`OCRExtraction` 包含 `documentClassification`：

```json
"documentClassification": {
  "requestedDocumentType": "CC",
  "detectedDocumentType": "DRCC",
  "detectedDocumentName": "Licencia de Conducción",
  "isMatch": false,
  "confidence": 1,
  "reason": "El documento es una licencia de conducción del Ministerio de Transporte."
}
```

- `detectedDocumentType` is `CC`, `DRCC`, or `UNKNOWN`.
- 仅当照片是您所要求的证件时，`isMatch` 才为 true。
- 将驾照作为 `CC` 发送时，仍会返回 HTTP 200，且 `documentType` 保持为 `CC`，但 `isMatch` 为 false。请在您的应用中拒绝该照片。
- 反之，将 cédula 作为 `DRCC` 发送时情况相同。
- 护照、车辆证（`TLCC`）或无法执行分类的情况均为 `UNKNOWN`，且 `isMatch` 为 false。

同一次扫描可以从 [Smart-Agent 中的 SmartScan](https://ai.verifik.co/smart-enroll/smart-scan) 继续进入 SmartCheck。系统读取照片后，可使用 OCR 提取的号码运行为该证件类型配置的核验，例如哥伦比亚 cédula 查询。

## 说明

- `image` 参数请使用 Base64 编码的图像或直接 URL。
- `cropFace` 参数通过聚焦证件内容来帮助提高准确率。
- 如果您知道证件类型，请指定 `documentType` 以获得更好的结果。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/ocr/scan-prompt
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 请求体必填：`image`。可选：`backImage`、`documentType`、`template`、`cropFace`。
