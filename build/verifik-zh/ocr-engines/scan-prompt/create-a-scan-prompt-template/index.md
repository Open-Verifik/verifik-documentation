# 创建 Scan Prompt 模板

> 通过 POST /v2/ocr/scan-prompt/template 创建包含自定义字段、证件类型与提示词指令的 OCR 提取模板。
> Canonical docs: https://docs.verifik.co/verifik-zh/ocr-engines/scan-prompt/create-a-scan-prompt-template/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt/template`

创建可复用、限于客户范围的 Scan Prompt 提取模板，定义目标 documentTypes、提取字段、输出格式和提示词指令。

- 客户端级别模板
- 可在 Scan Prompt 与 Scan Agent 中重复使用

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | OCR 模板的显示名称。 Example: `Custom CC Template`. |
| `code` | `string` | Yes | — | 模板的唯一机读代码。 Example: `custom_cc_v1`. |
| `prompt` | `string` | Yes | — | 提示词指令文本（至少 `50` 个字符）。 Example: `From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.`. |
| `documentTypes` | `string[]` | Yes | — | 此模板适用的证件类型非空数组（`1`–`100`）（例如 `["CC"]`）。 |
| `fields` | `string[]` | Yes | — | 要提取的结构化字段键的非空数组（`1`–`100`）。 |
| `format` | `string` | Yes | — | 所需的输出格式（例如 `json`）。 |
| `description` | `string` | No | — | 可选的可读模板说明。 Example: `Custom template for Colombian ID cards`. |
| `project` | `string` | No | — | 用于限定模板范围的可选 Project ObjectId（24 位十六进制）。 |
| `version` | `number` | No | `1` | 可选的模板版本（`0.1`–`9999`）。 |

### Example Request Body

```json
{
  "name": "Custom CC Template",
  "code": "custom_cc_v1",
  "description": "哥伦比亚身份证自定义模板",
  "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber",
    "dateOfBirth"
  ],
  "format": "json",
  "version": 1
}
```

### Sample Responses

#### 200 OK

新创建的 Scan Prompt 模板。

```json
{
  "data": {
    "_id": "67a1b2c3d4e5f6a7b8c9d0e1",
    "name": "Custom CC Template",
    "code": "custom_cc_v1",
    "description": "Custom template for Colombian ID cards",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber",
      "dateOfBirth"
    ],
    "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
    "format": "json",
    "system": false,
    "client": "68f18d25aafc7dbd2a0bd416",
    "active": true,
    "version": 1,
    "createdAt": "2026-12-09T12:00:00.000Z"
  }
}
```

#### 409 MissingParameter

提示词少于 50 个字符或缺少必填字段。

```json
{
  "code": "MissingParameter",
  "message": "\"prompt\" length must be at least 50 characters long"
}
```

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-prompt/template
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 请求体必填：`name`、`code`、`prompt`（至少 50 个字符）、`documentTypes`（1–100 项）、`fields`（1–100 项）、`format`。
- 可选请求体：`description`、`project`、`version`。
