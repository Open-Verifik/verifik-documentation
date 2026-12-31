# 创建姓名验证

> 将从证件中提取的姓名与政府官方记录进行比对，以验证姓名
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-name-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}/validate`

将从证件验证中提取的姓名与政府官方登记记录（哥伦比亚 CC/DRCC、巴拿马 CCPA、智利 CL）进行比对，并返回各字段的匹配置信度分数。

- 政府官方记录交叉核验
- 需先完成 signUpForm 和 document

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要交叉核对的证件验证记录的唯一 ObjectId。 Example: `document_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `force` | `boolean` | No | `false` | 即使已验证，也强制重新验证。 Example: `false`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Query

```json
{
  "force": "false"
}
```

### Sample Responses

#### 200 OK

官方姓名比对结果和置信度分数。

```json
{
  "success": true,
  "data": {
    "_id": "document_validation_123456789",
    "status": "ACTIVE",
    "nameValidation": {
      "firstName": {
        "provided": "John",
        "official": "John",
        "match": true,
        "confidence": 0.95
      },
      "lastName": {
        "provided": "Doe",
        "official": "Doe",
        "match": true,
        "confidence": 0.95
      },
      "overallMatch": true,
      "validationDate": "2024-01-15T10:32:00Z"
    },
    "updatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 Unsupported Type

```json
{
  "error": "Name validation not supported for this document type",
  "message": "UNSUPPORTED_DOCUMENT_TYPE"
}
```

#### 409 Prerequisites

```json
{
  "error": "Prerequisites not met",
  "message": "MISSING_PREREQUISITES"
}
```

## 支持的地区和证件类型

| 地区       | 证件类型 | 说明                  |
| ------------ | ------------- | ---------------------------- |
| **巴拿马**   | `CCPA`        | 巴拿马国民身份证      |
| **哥伦比亚** | `CC`          | 哥伦比亚国民身份证   |
| **哥伦比亚** | `DRCC`        | 哥伦比亚驾驶证   |
| **智利**    | `CL`          | 智利国民身份证     |

> **WARNING: 前提条件与计费**
用户必须先完成 `signUpForm` 和 `document` 两个步骤，才能运行姓名验证。姓名验证会根据您的 SmartEnroll 套餐按次收费。

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/document-validations/{id}/validate
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。可选查询参数：`force`（布尔值）。
