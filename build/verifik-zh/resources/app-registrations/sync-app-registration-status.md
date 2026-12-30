# 同步应用注册状态

> 更新应用注册流程的状态和步骤
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/sync-app-registration-status/

### Endpoint

**PUT** `https://api.verifik.co/v2/app-registrations/{id}/sync`

App Registration Sync 接口用于更新应用注册流程的状态和步骤。当满足特定条件或标准时，可用它来同步注册状态。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要同步的应用注册记录的唯一标识符，即创建应用注册时返回的 _id |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `step` | `string` | Yes | — | 指定要更新的步骤。有效值：skipKYC、instructions、signUpForm、basicInformation、document、liveness、form、end |
| `status` | `string` | Yes | — | 注册的新状态。有效值取决于步骤。skipKYC：COMPLETED_WITHOUT_KYC。instructions、signUpForm、basicInformation、document、liveness、form：ONGOING。end：COMPLETED、FAILED 或 NEEDS_MANUAL_VERIFICATION |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "step": "end",
  "status": "COMPLETED"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "John",
    "lastName": "Doe",
    "fullName": "John Doe",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "mandatory",
      "liveness": "mandatory",
      "form": "skip"
    },
    "appRegistrationId": "507f1f77bcf86cd799439011",
    "status": "ONGOING"
  }
}
```

#### 409

```json
{
  "code": "Conflict",
  "message": "signUpForm_validation_not_passed"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 500

```json
{
  "code": "step_not_supported",
  "message": "500:step_not_supported"
}
```

> **WARNING**
执行 `Sync` 时应使用的 JWT 令牌在创建 `App Registration` 时提供。您必须使用创建[应用注册](/verifik-zh/resources/app-registrations/create-an-app-registration)时返回的令牌来认证此请求。

### 步骤选项与状态组合

#### `skipKYC` 步骤

**状态：** `COMPLETED_WITHOUT_KYC`

**说明：** 跳过 KYC 验证

**执行内容：**
- 验证注册表单要求
- 如果 KYC 步骤不是必需的，则将状态更新为 ONGOING
- 将数据发送到 HubSpot 集成
- 返回带令牌的注册表单响应

**注意：** 只有当项目流程配置中的所有 KYC 步骤（basicInformation、document、form、liveness）均未设置为 "mandatory" 时，此步骤才有效。

> **WARNING**
**重要**：`skipKYC` 步骤对 `onboarding` 类型的流程至关重要，因为它提供用户登录您系统所需的身份验证令牌。用户将凭此令牌访问您的应用。

#### `instructions` 步骤

**状态：** `ONGOING`

**说明：** 继续进行说明步骤

**执行内容：**
- 将状态更新为 ONGOING
- 进入流程的下一步

#### `signUpForm` 步骤

**状态：** `ONGOING`

**说明：** 继续填写注册表单

**执行内容：**
- 验证注册表单要求
- 将状态更新为 ONGOING
- 返回带令牌的注册表单响应

#### `basicInformation` 步骤

**状态：** `ONGOING`

**说明：** 继续填写基本信息

**执行内容：**
- 将状态更新为 ONGOING
- 进入流程的下一步

#### `document` 步骤

**状态：** `ONGOING`

**说明：** 继续进行证件验证

**执行内容：**
- 将状态更新为 ONGOING
- 返回带令牌的注册表单响应

#### `liveness` 步骤

**状态：** `ONGOING`

**说明：** 继续进行活体检测

**执行内容：**
- 将状态更新为 ONGOING
- 返回带令牌的活体检测响应

#### `form` 步骤

**状态：** `ONGOING`

**说明：** 继续完成表单

**执行内容：**
- 将状态更新为 ONGOING
- 进入流程的下一步

#### `end` 步骤 ⭐ **对 onboarding 流程至关重要**

**状态：** `COMPLETED`、`FAILED` 或 `NEEDS_MANUAL_VERIFICATION`

**说明：** 成功完成注册

**执行内容：**
- **验证所有必填字段和必需的核验项**
- **将状态更新为 COMPLETED、FAILED 或 NEEDS_MANUAL_VERIFICATION**
- **返回用于用户登录的身份验证令牌**
- 将完成数据发送到 HubSpot 集成
- 触发 Webhook 事件

> **WARNING**
**重要**：`end` 步骤对 `onboarding` 类型的流程至关重要，因为它提供用户登录您系统所需的身份验证令牌。如果未完成此步骤，用户将无法访问其账户。

### 说明

- **不是托管的续接 URL**：此接口在活动会话**内部**更新步骤和状态，不会生成 `https://access.verifik.co/verify/{projectId}?token=...`。若要让用户返回托管的 SmartEnroll，请使用[重新发送应用注册链接](/verifik-zh/resources/app-registrations/resend-an-app-registration-link)。
- **令牌生成**：`end` 步骤是唯一保证生成用户身份验证令牌的步骤
- **验证要求**：每个步骤可能都有必须满足的特定验证要求
- **跳过 KYC 的逻辑**：仅当未配置必需的验证步骤时，才能跳过 KYC
- **Webhook 集成**：如果在项目流程中进行了配置，所有状态变更都会触发 Webhook 事件
- **状态流转控制**：
  - `ONGOING` - 将注册流程推进到下一步
  - `COMPLETED` - 完成注册并授予完整访问权限
  - `FAILED` - 将注册标记为未成功，但仍提供访问令牌
  - `NEEDS_MANUAL_VERIFICATION` - 完成前需要人工审核

### 常见使用场景

- **完成注册**：使用 `end` 步骤和 `COMPLETED` 状态完成用户注册
- **跳过验证**：在适当情况下，使用 `skipKYC` 步骤绕过验证要求
- **人工审核**：对被标记的注册，使用 `end` 步骤和 `NEEDS_MANUAL_VERIFICATION` 状态
- **步骤推进**：使用中间步骤引导用户完成注册流程

此接口可全面控制应用注册流程，让您能够管理用户进度、处理边缘情况，并确保为 onboarding 流程正确生成身份验证令牌。

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/app-registrations/{id}/sync
```

- 路径参数：`id`
- 请求体参数：`step`、`status`
