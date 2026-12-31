# Scan Agent

> SmartScan OCR 智能体接口（POST /v2/ocr/scan-agent），用于多面证件的结构化提取，可选哥伦比亚 cédula PDF417 条码验证。
> Canonical docs: https://docs.verifik.co/verifik-zh/ocr-engines/scan-agent/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-agent`

适用于单面或双面身份证件的 SmartScan AI 文档提取智能体。使用项目流程规则或自定义模板提取结构化字段，将 validationMethod 设为 SCAN_AGENT，并可选执行哥伦比亚 cédula PDF417 条码交叉核对。

- 正反面采集
- 可选的哥伦比亚 PDF417 条形码
- 受数据保留策略管控

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | 证件正面图像，格式为原始 Base64、`data:image/...;base64,...` 数据 URI 或 HTTPS URL。 Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | 可选的证件背面图像（解码哥伦比亚 cédula PDF417 条码时必填）。 Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `documentType` | `string` | No | — | 可选的证件类型提示（例如 `CC`、`DNI`、`INE`、`PA`）。 |
| `template` | `string` | No | — | 可选的 Scan Template ObjectId（24 位十六进制），用于固定提取模式和字段。 |
| `project` | `string` | No | — | 与此次提取关联的可选 Project ObjectId（24 位十六进制）。 |
| `projectFlow` | `string` | No | — | 可选的 ProjectFlow ObjectId（24 位十六进制），提供流程级提取和条码规则。 |
| `documentValidationId` | `string` | No | — | 用于附加提取结果的可选 `DocumentValidation` ObjectId（24 位十六进制）。 |
| `colombianBarcodeValidation` | `boolean` | No | `false` | When `true`, runs Colombian cédula PDF417 barcode anti-fraud validation on `backImage` and attaches results under `OCRExtraction.barcodeValidation`. If omitted, the `projectFlow` setting applies. |
| `barcodeReadAttempts` | `integer` | No | — | 启用 `colombianBarcodeValidation` 时可选的条码解码重试次数上限（`1`–`20`）。 |

旧别名 `POST /v2/ocr/scan-gpt` 使用相同的 `SCAN_AGENT` 提取系列（`image` 必填；`documentType`、`backImage`、`template` 可选）。新的集成应使用 `POST /v2/ocr/scan-agent`。

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "backImage": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "documentType": "CC",
  "colombianBarcodeValidation": true
}
```

### Sample Responses

#### 200 OK (with Barcode)

已确认哥伦比亚 PDF417 条码交叉核对的结构化提取。

```json
{
  "data": {
    "validationMethod": "SCAN_AGENT",
    "OCRExtraction": {
      "documentType": "CC",
      "documentNumber": "1234567890",
      "firstName": "MARIA",
      "lastName": "LOPEZ GARCIA",
      "barcodeValidation": {
        "verdict": "confirmed",
        "attempts": 1,
        "barcode": {
          "documentNumber": "1234567890",
          "primerNombre": "MARIA",
          "segundoNombre": "ELENA",
          "primerApellido": "LOPEZ",
          "segundoApellido": "GARCIA",
          "gender": "F",
          "dateOfBirth": "15/03/1992",
          "bloodType": "O+",
          "fullName": "MARIA ELENA LOPEZ GARCIA"
        },
        "matchScores": {
          "documentNumber": 1,
          "firstName": 0.98,
          "lastName": 0.97
        },
        "disagreements": []
      }
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 3:00 PM"
  },
  "id": "SA12B"
}
```

#### 401 Unauthorized

Bearer 令牌缺失或无效。

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

必填字段无效或缺失。

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

**Scan Agent** 是 SmartScan 的 OCR 入口，供经过训练的项目流程和直接 API 集成从身份证件中提取结构化字段。它是对 [Scan Prompt](/verifik-zh/ocr-engines/scan-prompt)（灵活提示词）和 [Scan Studio](/verifik-zh/ocr-engines/scan-studio)（经训练的 v3 模型）的补充。

## 哥伦比亚条形码验证 {#colombian-barcode-validation}

在哥伦比亚 **CC** 流程中，条码交叉核对相当于**自动化反欺诈防护**。如果欺诈者出示正面文字被篡改的证件（修改了姓名或证件号码），条码验证会自动标记不一致（**`verdict: "mismatch"`**），并将该注册标记为需要人工审核（`NEEDS_MANUAL_VERIFICATION`）。如果条码本身被篡改或损坏，则解码失败（**`verdict: "unreadable"`**）。

可在以下任一位置启用条码验证：

1. **项目流程** — 在 Verifik 客户面板的 SmartScan / SmartEnroll 项目流程设置中开启 **`colombianBarcodeValidation`**。
2. **请求体** — 在 `POST /v2/ocr/scan-agent` 中传入 **`colombianBarcodeValidation: true`**，可强制该次调用读取条码（适用于测试或一次性 API 集成）。

启用后且存在可用的**背面**图像时，OCR 提取结果会包含 **`barcodeValidation`**，其判定和字段与独立条码 API 相同（`decoded` / `unreadable`；当流程提供交叉核对输入时为 `confirmed` / `mismatch` / `unreadable`）。

独立 API 参考、防欺诈指南和计费规则：[哥伦比亚 — Cédula 条码（PDF417）](/verifik-zh/identity-validation/colombia/colombian-cedula-barcode)。

## 数据保留

未关联项目的扫描使用账户的[数据保留](/verifik-zh/getting-started/data-retention)政策。默认政策为 `store`。

| | 即时响应 | 已保存的扫描记录 |
| --- | --- | --- |
| `url`, `backUrl` | 一小时后过期的 `https` 链接。绝不会是 `data:` URI。 | 所引用的图像文件仅在所选政策规定的保留期内存在。 |
| 提取的字段 | 从证件读取的完整值。 | 已存储的记录会进行掩码处理；清除后，保留的个人字段仅保留最后四个字符。 |

与应用注册关联的 SmartEnroll 扫描使用账户、项目和流程政策。下级设置不能放宽更严格的上级政策。政策变更仅适用于新创建的扫描；旧记录保留其创建时分配的保留标记。

## 说明

- 条码验证需要清晰的**背面**图像；仅上传正面时，条码步骤会被跳过或标记为 **`unreadable`**。
- 额度使用取决于您的 **SmartScan / smartENROLL** 功能配置（客户面板或 Postman）。参见 [Smart Scan 概览](/verifik-zh/smart-scan)。
- 项目启用后，托管证件采集也可以运行条码验证 — 参见[应用注册证件验证](/verifik-zh/resources/document-validations/create-an-app-registration-document-validation#colombian-cedula-barcode)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/ocr/scan-agent
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 请求体参数：`image`、`backImage`、`documentType`、`template`、`project`、`projectFlow`、`documentValidationId`、`colombianBarcodeValidation`、`barcodeReadAttempts`。
