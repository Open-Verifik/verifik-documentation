# 更新生物识别验证

> 通过 PUT /v2/biometric-validations/{id} 更新现有生物识别验证记录的状态、元数据、集合分配或 Webhook 配置。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/update-a-biometric-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/biometric-validations/{id}`

更新现有生物识别验证记录的可变字段，包括 status、type、redirectUrl、webhookUrl、assignedCollection、livenessScore 或失败元数据。JSON 请求体中必须至少提供一个字段。

- 租户级别更新
- 需要 >= 1 个请求体字段

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要更新的生物识别验证的 24 位十六进制 ObjectId。 Example: `674de8df21c72be3cc42b8a7`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | 更新后的验证生命周期状态。 Values: `failed`, `validated`, `sent`, `new`, `expired`. Example: `validated`. |
| `type` | `string` | No | — | 验证流程类别。 Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `redirectUrl` | `string` | No | — | 更新后的重定向目标 URL。 Example: `https://example.com/onboarding/done`. |
| `webhookUrl` | `string` | No | — | 更新后的 Webhook 回调 URL。 Example: `https://example.com/webhooks/biometric`. |
| `url` | `string` | No | — | 已存储人脸图像的 URL 引用。 |
| `requires2FA` | `boolean` | No | — | 切换是否要求双因素认证。 |
| `assignedCollection` | `string` | No | — | 分配给此生物识别记录的集合 ObjectId。 |
| `collectionCode` | `string` | No | — | 集合代码字符串。 |
| `livenessScore` | `number` | No | — | 数值型活体检测分数。 |
| `failedReason` | `string` | No | — | 当 `status` 为 `failed` 时，便于阅读的失败说明。 |
| `location` | `string` | No | — | 可选的地理位置字符串。 |
| `response` | `object` | No | — | 提供商原始响应载荷对象（可选）。 |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Example Request Body

```json
{
  "status": "validated",
  "redirectUrl": "https://example.com/onboarding/done",
  "webhookUrl": "https://example.com/webhooks/biometric"
}
```

### Sample Responses

#### 200 OK

更新后的生物识别验证记录。

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "68f18d25aafc7dbd2a0bd416",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "validated",
    "type": "onboarding",
    "redirectUrl": "https://example.com/onboarding/done",
    "webhookUrl": "https://example.com/webhooks/biometric",
    "updatedAt": "2026-12-09T14:20:00.000Z"
  }
}
```

#### 409 MissingParameter

请求体为空或枚举值无效。

```json
{
  "code": "MissingParameter",
  "message": "No parameters provided to update"
}
```

#### 404 Not Found

未找到此客户端的生物识别验证。

```json
{
  "code": "NotFound",
  "message": "biometric_validation_not_found"
}
```

纯文本 Markdown 参考

### Endpoint

```
PUT https://api.verifik.co/v2/biometric-validations/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。
- 请求体参数（至少一个）：`status`（`failed` | `validated` | `sent` | `new` | `expired`）、`type`、`redirectUrl`、`webhookUrl`、`url`、`requires2FA`、`assignedCollection`、`collectionCode`、`livenessScore`、`failedReason`、`location`、`response`。
