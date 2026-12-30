# 为应用注册创建证件验证

> 为应用注册创建证件验证，以核验身份证件
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/document-validations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

为进行中的 SmartEnroll 应用注册会话提交证件正面和/或背面图片。系统会执行 OCR 提取，在项目启用时对哥伦比亚 PDF417 条码进行交叉核对，并将验证关联到注册人。

- 需要应用注册 JWT
- 自动处理哥伦比亚条码（项目流程）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <app_registration_token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | Base64 编码的证件正面图片。`image` 或 `backImage` 至少需要一个。 Example: `base64_encoded_document_image`. |
| `backImage` | `string` | Conditional | — | Base64 编码的证件背面图片。`image` 或 `backImage` 至少需要一个。 Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `false` | 覆盖同一应用注册中之前的证件验证。 Example: `true`. |
| `barcodeReadAttempts` | `integer` | No | — | 项目启用哥伦比亚条码验证时，条码解码的可选重试次数（`1`–`20`）。 |

`image` 和 `backImage` 必须至少提供一个。

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200 OK

证件验证已创建并关联到应用注册。

```json
{
  "data": {
    "documentValidation": {
      "_id": "507f1f77bcf86cd799439011",
      "appRegistration": "507f1f77bcf86cd799439012",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439014",
      "projectFlow": "507f1f77bcf86cd799439015",
      "documentType": "Passport",
      "documentCategory": "ID",
      "status": "ASSESSING",
      "validationMethod": "OCR",
      "inputMethod": "FILE_UPLOAD",
      "imageValidated": false,
      "namesMatch": false,
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 409 Already Exists

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 422 Missing Image

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 404 Not Found

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING: 需要应用注册令牌**
必须使用创建[应用注册](/verifik-zh/resources/app-registrations/create-an-app-registration)时返回的 JWT `token` 对此端点进行认证。

## 哥伦比亚身份证条码 {#colombian-cedula-barcode}

当 SmartEnroll **项目**（或项目流程）启用了 **`colombianBarcodeValidation`** 时，为哥伦比亚 **CC** 证件发送 **`backImage`** 会触发 PDF417 条码读取，并与 OCR 和注册字段交叉核对。结果会出现在证件验证的返回数据中（例如 OCR 提取下的 **`barcodeValidation`**），判定与[哥伦比亚身份证条码](/verifik-zh/identity-validation/colombia/colombian-cedula-barcode)相同：`confirmed`、`mismatch` 或 `unreadable`。

此端点无需单独传递标志，是否执行条码步骤由项目设置决定。如需在托管注册之外直接使用 API，请使用 `POST /v2/co/cedula/barcode`，或在 [Scan Agent](/verifik-zh/ocr-engines/scan-agent) 上启用 **`colombianBarcodeValidation`**。

## 说明

- **至少需要一张图片**：必须提供 `image`、`backImage` 或两者。
- **额度扣除**：自动从您的 SmartEnroll 套餐中扣除额度。
- **force 标志**：设置 `force: true` 可替换同一应用注册中已有的证件验证。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- 请求头：`Content-Type: application/json`、`Authorization: Bearer <app_registration_token>`
- 请求体参数：`image`（条件必填）、`backImage`（条件必填）、`force`（布尔值）、`barcodeReadAttempts`（1–20）。
