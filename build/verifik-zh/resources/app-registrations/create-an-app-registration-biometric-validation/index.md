# 创建应用注册生物识别验证

> 使用人脸识别和活体检测为应用注册创建生物识别验证
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/create-an-app-registration-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-registration`

生物识别验证是 Verifik 系统中的一个实例，可在开户过程中通过人脸识别和活体检测来处理和验证用户身份。该流程借助先进的安全技术核验用户独有的生物特征，确保用户的真实性…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | 用于生物识别验证和活体检测的 Base64 编码人脸图像。图像应为数据 URI 格式（例如 data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...） |
| `os` | `string` | Yes | — | 设备的操作系统。有效值：DESKTOP、IOS、ANDROID |
| `force` | `boolean` | No | `s` | 即使人员已存在也强制创建的可选标志。默认为 false。设为 true 时，将在必要时覆盖现有的人员记录 |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "os": "DESKTOP"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "STARTED",
    "email": "user@example.com",
    "countryCode": "+1",
    "phone": "5551234567",
    "biometricValidation": "674de8df21c72be3cc42b8a8",
    "person": "674de8df21c72be3cc42b8a9",
    "informationValidation": "674de8df21c72be3cc42b8a10",
    "assignedCollection": "507f1f77bcf86cd799439016",
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
}
```

#### 409 (Person Already Set)

```json
{
  "code": "person_already_set",
  "message": "409:person_already_set"
}
```

#### 409 (Liveness Failed)

```json
{
  "code": "Conflict",
  "message": "liveness_failed@0.45",
  "failureKind": "score",
  "failureReason": "liveness_failed",
  "livenessScore": 0.45,
  "minimumScore": 0.65,
  "scoreBand": "far_miss",
  "attemptsUsed": 1,
  "attemptLimit": 3,
  "remainingAttempts": 2
}
```

#### 409 (Capture Quality Reject)

```json
{
  "code": "Conflict",
  "message": "liveness_quality@ERR_PAYLOAD_IS_TOO_LARGE",
  "failureKind": "quality",
  "failureReason": "image_too_large",
  "minimumScore": 0.65,
  "attemptsUsed": 0,
  "attemptLimit": 3,
  "remainingAttempts": 3
}
```

#### 404

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING**
创建 `App Registration Biometric Validations` 时应使用的 JWT 令牌由 `App Registration` 在创建时提供。您必须使用创建[应用注册](/verifik-zh/resources/app-registrations/create-an-app-registration)时返回的令牌来认证此请求。

### 说明

- **需要应用注册**：此接口需要状态为 "STARTED" 或 "ONGOING" 的有效应用注册会话。
- **活体检测**：先进的防伪冒技术确保被核验者本人在场。
- **集合集成**：项目必须已分配用于存储生物识别数据的集合。
- **创建人员**：系统会自动创建人员记录并与应用注册关联。
- **额度扣费**：此接口会自动从您的 SmartEnroll 套餐中扣除额度。
- **图像处理**：人脸图像会同时用于生物特征比对和活体检测。
- **force 标志**：如有需要，可使用 force 标志覆盖现有的人员记录。
- **活体检测配置**：系统使用项目流程中的默认活体检测设置（最低分数：0.6，搜索模式：ACCURATE，搜索最低分数：0.9）。您可以在项目流程配置中自定义这些设置。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/biometric-validations/app-registration
```

- 请求体参数：`image`、`os`、`force`
