# 创建证件验证

> 通过 POST /v2/document-validations 创建新的独立证件验证记录。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations`

使用 documentType、documentNumber、证件图像 URL 以及可选的 Webhook/重定向元数据，直接在您已认证的客户端下创建新的证件验证记录。对于托管的 SmartEnroll onboarding 会话，请参阅 POST /v2/document-validations/app-registration。

- 服务器到服务器直接创建
- 支持 Webhook 与重定向

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型代码（例如 `CC`、`DNI`、`INE`、`PA`）。 |
| `documentNumber` | `string` | No | — | 与验证记录关联的证件号码。 Example: `1234567890`. |
| `type` | `string` | No | `validation` | 验证工作流类型。 Values: `validation`, `login`, `signup`, `ocr`, `demo`. Example: `validation`. |
| `url` | `string` | No | — | 证件图像的 HTTPS URL（可选）。 Example: `https://storage.verifik.co/docs/front.jpg`. |
| `redirectUrl` | `string` | No | — | 验证完成后的重定向 URL（可选）。 Example: `https://example.com/kyc/complete`. |
| `webhookUrl` | `string` | No | — | 可选的 Webhook 回调 URL。 Example: `https://example.com/webhooks/verifik`. |
| `requires2FA` | `boolean` | No | `false` | 是否需要双因素身份验证。 |

### Example Request Body

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "type": "validation",
  "redirectUrl": "https://example.com/kyc/complete",
  "webhookUrl": "https://example.com/webhooks/verifik",
  "requires2FA": false
}
```

### Sample Responses

#### 200 OK

新创建的证件验证记录。

```json
{
  "data": {
    "_id": "67a2b3c4d5e6f7a8b9c0d1e2",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentType": "CC",
    "documentNumber": "1234567890",
    "type": "validation",
    "status": "ASSESSING",
    "requires2FA": false,
    "redirectUrl": "https://example.com/kyc/complete",
    "webhookUrl": "https://example.com/webhooks/verifik",
    "createdAt": "2026-12-09T14:00:00.000Z",
    "updatedAt": "2026-12-09T14:00:00.000Z"
  }
}
```

#### 401 Unauthorized

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

```json
{
  "code": "MissingParameter",
  "message": "Missing required fields"
}
```

## 相关接口

- For SmartEnroll App Registration document scanning (front/back Base64 OCR + Colombian barcode cross-check), use [Create an App Registration Document Validation](/verifik-zh/resources/app-registrations/create-an-app-registration-document-validation).
- 若要对现有验证执行政府官方姓名核验，请使用[创建姓名验证](/verifik-zh/resources/create-a-name-validation)。

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/document-validations
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 请求体参数：`documentType`、`documentNumber`、`type`（`validation` | `login` | `signup` | `ocr` | `demo`）、`url`、`redirectUrl`、`webhookUrl`、`requires2FA`。
