# 获取生物识别验证

> 使用唯一标识符获取特定的生物识别验证记录
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/retrieve-a-biometric-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations/{id}`

通过唯一 ObjectId 获取特定的生物识别验证记录，包括活体检测分数、验证结果以及可选展开的关联数据。

- 免费读取调用（0 额度）
- 支持 populates[]

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要获取的生物识别验证的唯一 ObjectId。 Example: `biometric_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | 要在响应中展开的关联实体。 Values: `client`, `project`, `projectFlow`, `appRegistration`. |
| `where_status` | `string` | No | — | 可选的状态筛选条件。 Values: `new`, `sent`, `validated`, `failed`, `expired`. |
| `where_type` | `string` | No | — | 可选的验证类型筛选条件。 Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |

### Example Path Parameters

```json
{
  "id": "biometric_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "project",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200 OK

包含已展开关联数据和活体检测分数的生物识别验证记录。

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "project": {
      "_id": "project_123456789",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "livenessSession": "liveness_123456789",
    "appRegistration": "reg_123456789",
    "status": "validated",
    "identifier": "user@example.com",
    "type": "validation",
    "biometricData": {
      "quality": "good",
      "livenessScore": 0.95
    },
    "verificationResults": {
      "livenessDetection": "passed",
      "identityMatch": "passed",
      "qualityScore": 0.95,
      "antiSpoofing": "passed"
    },
    "riskScore": 0.05,
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:32:00Z"
  }
}
```

#### 404 Not Found

未找到生物识别验证记录。

```json
{
  "success": false,
  "error": "Biometric validation not found",
  "code": "BIOMETRIC_VALIDATION_NOT_FOUND"
}
```

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/biometric-validations/{id}
```

- 标头：`Accept: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。查询参数：`populates[]`、`where_status`、`where_type`。
