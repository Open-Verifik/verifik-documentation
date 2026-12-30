# 获取应用注册

> 按 ID 获取特定应用注册
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/retrieve-an-app-registration/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations/{id}`

按 ID 获取特定应用注册的详细信息。您可以填充验证、项目和项目流程等相关对象。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 应用注册的唯一标识符 |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | 填充关联对象。可用值：project、projectFlow、emailValidation、phoneValidation、biometricValidation、documentValidation、informationValidation、person、face、documentFace、compareFaceVerification、cryptoValidation、formSubmittion、signature、accessControlLog |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "project",
    "projectFlow",
    "emailValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "507f1f77bcf86cd799439015",
      "type": "onboarding",
      "target": "personal"
    },
    "status": "ONGOING",
    "email": "user@example.com",
    "phone": "1234567890",
    "countryCode": "+1",
    "currentStep": "1",
    "language": "en",
    "emailValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "email": "user@example.com",
      "status": "validated"
    },
    "phoneValidation": {
      "_id": "674de8df21c72be3cc42b8a9",
      "phone": "1234567890",
      "status": "validated"
    },
    "biometricValidation": null,
    "documentValidation": null,
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a10",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "AppRegistration_not_found",
  "code": "NotFound"
}
```

### 解读人脸比对分数（SmartEnroll）

**没有**公开的 `GET /v2/face-verifications/:id`（或类似接口）可仅凭 id 加载 FaceVerification。托管人脸比对完成后，分数保存在应用注册中 `compareFaceVerification` 所引用的关联 `FaceVerification` 文档中。

```
GET https://api.verifik.co/v2/app-registrations/{id}?populates[]=compareFaceVerification
```

填充后的对象包含 `result.score`、`result.passed`、`result.compare_min_score` 和 `comparedAt` 等字段。FaceVerification 记录在生产环境中的 TTL 约为 **90 天**（开发环境更短）；过期后，即使应用注册仍存在，填充结果也可能为空。

### 说明

- **Populates**：使用 `populates[]` 查询参数在响应中包含相关对象，从而减少额外的 API 调用。
- **不含续办 URL**：此响应不包含托管恢复 `link`。当用户需要继续 SmartEnroll 时，请使用[重新发送应用注册链接](/verifik-zh/resources/app-registrations/resend-an-app-registration-link)。
- **令牌访问**：使用应用注册令牌时，您可以通过 `/me` 接口或省略 ID 来访问自己的注册。
- **状态值**：状态可以是 `STARTED`、`ONGOING`、`COMPLETED`、`COMPLETED_WITHOUT_KYC`、`FAILED`、`NEEDS_MANUAL_VERIFICATION` 或 `EXPIRED`。
- **关联对象**：展开的对象包含完整详情，而不只是标识符引用。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/app-registrations/{id}
```

- 路径参数：`id`
- 查询参数：`populates[]`
