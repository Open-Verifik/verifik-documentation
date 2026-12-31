# Biometric Validation 对象

> Biometric Validation 对象表示通过生物识别数据核验用户身份的过程

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/the-biometric-validation-object/
### 概述

Biometric Validation 对象表示在您的 Verifik 项目中通过生物识别数据核验用户身份的过程。该对象包含跟踪和管理生物识别验证请求所需的全部信息，包括人脸识别和活体检测。

### 属性

#### `client`
类型：string（引用 ID）
Required: Read-Only

拥有此生物识别验证的客户端账户。系统会根据您的身份验证令牌自动设置。

#### `project`
类型：string（引用 ID）
必填：否

执行此生物识别验证的项目，即创建项目时生成的 `_id`。

#### `projectFlow`
类型：string（引用 ID）
必填：是

执行此生物识别验证的项目流程，即创建项目流程时生成的 `_id`。

#### `livenessSession`
类型：string（引用 ID）
必填：否

与此生物识别验证关联的活体检测会话，用于跟踪用户的活体检测过程。

#### `appRegistration`
类型：string（引用 ID）
必填：否

与此生物识别验证关联的应用注册记录，将验证与特定的用户注册流程联系起来。

#### `status`
类型：String
必填：是

生物识别验证流程的当前状态。可以是：

* `"new"` - 验证请求已创建但尚未处理（默认）
* `"pending"` - 验证进行中
* `"completed"` - 生物识别验证成功完成
* `"failed"` - 生物识别验证失败
* `"expired"` - 验证会话已过期

#### `identifier`
类型：String
必填：是

用户或会话的唯一标识符（例如邮箱、电话或自定义 ID）。

#### `type`
类型：String
必填：是

所执行的生物识别验证类型：

* `"validation"` - 常规生物识别身份验证
* `"login"` - 用户身份验证时的生物识别验证
* `"onboarding"` - 用户注册时的生物识别验证

#### `expiresAt`
类型：Date
必填：否

验证会话的过期日期和时间。

#### `redirectUrl`
类型：String
必填：否

验证成功后重定向的 URL。

#### `webhookUrl`
类型：String
必填：否

用于验证状态通知的 Webhook URL。

#### `requires2FA`
Type: Boolean
必填：否

表示是否需要双重认证的标志。

#### `ipAddress`
类型：String
必填：否

执行验证的用户的 IP 地址。

#### `sendViaEmail`
Type: Boolean
必填：否

是否通过邮件发送验证链接的标志。

#### `email`
类型：String
必填：否

用于接收验证链接的邮箱地址（sendViaEmail 为 true 时必填）。

#### `language`
类型：String
必填：否

邮件模板的语言（en/es）。默认为 "en"。

#### `biometricData`
Type: Object
必填：否

包含生物识别数据和验证结果：

* `faceImage` - Base64 编码的人脸图像
* `template` - 生物特征模板数据
* `quality` - 图像质量分数
* `livenessScore` - 活体检测分数

#### `verificationResults`
Type: Object
必填：否

包含验证结果：

* `livenessDetection` - 活体检测结果
* `identityMatch` - 身份匹配结果
* `qualityScore` - 总体质量分数
* `antiSpoofing` - 防伪检测结果

#### `riskScore`
类型：Number
必填：否

验证的风险评估分数。

#### `createdAt`
类型：Date
必填：是

生物识别验证的创建时间。

#### `updatedAt`
类型：Date
必填：是

生物识别验证的最后更新时间。

#### `completedAt`
类型：Date
必填：否

生物识别验证成功完成的时间。

### 对象示例

```json
{
  "_id": "biometric_validation_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "livenessSession": "liveness_123456789",
  "appRegistration": "reg_123456789",
  "status": "completed",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en",
  "biometricData": {
    "faceImage": "base64_encoded_image",
    "template": "biometric_template_data",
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
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
