# 为应用注册创建证件验证

> 为应用注册创建证件验证，以核验身份证件
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

证件验证是 Verifik 系统中的一个实例，可在应用注册过程中处理和验证身份证件。该流程确保用户证件的真实性，并通过多种分析方法提供安全的核验。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | No | — | 将被扫描和分析的证件的 base64 编码图像。image 或 backImage 至少提供一个 Example: `base64_encoded_document_image`. |
| `backImage` | `string` | No | — | 将被扫描和分析的证件背面的 base64 编码图像。image 或 backImage 至少提供一个 Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `s` | 使用 force 覆盖之前尝试的值。设为 true 时，即使该应用注册已存在证件验证，也允许创建新的证件验证。默认为 false |

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200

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
      "fullNameMatchPercentage": 0,
      "firstNameMatchPercentage": 0,
      "lastNameMatchPercentage": 0,
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 422

```json
{
  "code": "MissingParameter",
  "message": "missing image"
}
```

#### 422 (Missing Image or BackImage)

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 409 (Already Exists)

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 409 (Document Liveness Failed)

```json
{
  "code": "document_liveness_failed",
  "message": "409:document_liveness_failed",
  "data": {
    "documentLiveness": {
      "_id": "69001b0d3440483cbaae2d68",
      "isLive": false,
      "aggregatedScore": 0.142,
      "screenReplayScore": 0.142
    }
  }
}
```

> **WARNING**
创建 `App Registration Document Validations` 时应使用的 JWT 令牌由 `App Registration` 在创建时提供。您必须使用创建[应用注册](/verifik-zh/resources/app-registrations/create-an-app-registration)时返回的令牌来认证此请求。

### 说明

- **需要应用注册**：此接口需要有效的应用注册会话。必须使用创建应用注册时返回的令牌。
- **至少需要一张图像**：请求中必须提供 `image` 或 `backImage`（或两者都提供）。
- **证件处理**：使用 OCR（光学字符识别）处理证件，以提取和验证信息。
- **状态值**：证件验证状态可以是 `ASSESSING`、`VALIDATED`、`FAILED`，或根据验证流程的其他状态值。
- **额度扣费**：此接口会自动从您的 SmartEnroll 套餐中扣除额度。
- **SmartEnroll 第 2 步证件活体检测**：当 `projectFlow.documents.documentLiveness.enabled` 为 `true` 时，Verifik 会在 OCR 和登记查询之前，自动对提交的身份证件图像运行证件活体检测。
  - 检测到伪冒时（`isLive: false`），Verifik 会在返回 HTTP `409 document_liveness_failed` **之前**发送 **`onboarding_document_liveness_failed`** Webhook（附带取证分析摘要）。
  - 通过时（`isLive: true`），填充后的 **`documentLiveness`** 摘要会附加到 `DocumentValidation` 记录，并包含在 `onboarding_document_validation_created` Webhook 中。
- **force 标志**：如有需要，可使用 `force` 参数覆盖现有的证件验证。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- 请求体参数：`image`、`backImage`、`force`
