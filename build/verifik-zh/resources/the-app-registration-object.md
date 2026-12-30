# App Registration 对象

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/the-app-registration-object/
### 概述

App Registration 对象表示您的 Verifik 项目中的用户注册流程。该对象包含跟踪和管理用户注册请求及相关验证流程所需的全部信息。

### 属性

#### `client`
**类型：** string（引用 ID）
**必填：** 是

与此注册关联的客户端。

#### `project`
**类型：** string（引用 ID）
**必填：** 是

此注册所属的项目。

#### `projectFlow`
**类型：** string（引用 ID）
**必填：** 是

此注册使用的具体流程配置。

#### `smartLink`
**类型：** String
**必填：** 否

当注册通过 **OneTimeLink**（`link.verifik.co`）产品创建时，对该链接的引用。这**不是**托管 SmartEnroll 的续接 URL。若要恢复未完成的 `/verify/{projectId}` 会话，请调用[重新发送应用注册链接](/verifik-zh/resources/app-registrations/resend-an-app-registration-link)。

#### `status`
**类型：** String
**必填：** 是

注册流程的当前状态。可以是：
* `STARTED` - 注册请求已创建但尚未处理
* `ONGOING` - 注册进行中
* `COMPLETED` - 注册成功完成
* `COMPLETED_WITHOUT_KYC` - 未经 KYC 验证即完成注册
* `FAILED` - 注册失败
* `NEEDS_MANUAL_VERIFICATION` - 注册需要人工审核
* `EXPIRED` - 注册会话已过期

#### `email`
**类型：** String
**必填：** 否

要注册的用户的邮箱地址。`email` 或 `phone` 必须提供其一。

#### `phone`
**类型：** String
**必填：** 否

待注册用户的电话号码。`email` 或 `phone` 必须提供其一。

#### `countryCode`
**类型：** String
**必填：** 否

电话号码对应的国家/地区代码。如果提供了 `phone`，则为必填。格式：`+123`

#### `fullName`
**类型：** String
**必填：** 否

注册人的全名。也可以改用 `firstName` 和 `lastName`。

#### `firstName`
**类型：** String
**必填：** 否

注册人的名字。

#### `lastName`
**类型：** String
**必填：** 否

注册人的姓氏。

#### `language`
**类型：** String
**必填：** 否

此注册的 OTP 及相关邮件使用的语言（常用值：`en`、`es`；后端还支持 `fr`、`br`、`ja` 等）。托管的 SmartEnroll SDK 会根据注册者当前的界面语言设置此值。在项目流程的邮件模板编辑器中编辑某个语言标签页，只会保存该语言的自定义文案，不会改变发送所用的语言。默认值：`"en"`。

#### `currentStep`
**类型：** String
**必填：** 是

注册流程的当前步骤。

#### `informationValidation`
**类型：** string（引用 ID）
**必填：** 否

如果收集了基本信息，则为对 Information Validation 对象的引用。

#### `emailValidation`
**类型：** string（引用 ID）
**必填：** 否

如果执行了邮箱验证，则为对 Email Validation 对象的引用。

#### `phoneValidation`
**类型：** string（引用 ID）
**必填：** 否

如果执行了电话验证，则为对 Phone Validation 对象的引用。

#### `biometricValidation`
**类型：** string（引用 ID）
**必填：** 否

如果执行了生物识别验证，则为对 Biometric Validation 对象的引用。

#### `documentValidation`
**类型：** string（引用 ID）
**必填：** 否

如果执行了证件验证，则为对 Document Validation 对象的引用。

#### `person`
**类型：** string（引用 ID）
**必填：** 否

对生物识别验证期间创建的 Person 对象的引用。

#### `assignedCollection`
**类型：** string（引用 ID）
**必填：** 否

对指定用于存储生物识别数据的 Collection 的引用。

#### `zelfKey`
**类型：** Object 或 null
**必填：** 否

当 `ProjectFlow` 上启用了统一的 **HumanID (`humanAuthn`)** 时填充。包含所生成 HumanID 凭证的元数据（`enabled`、`mode`、`outputFormat`、`storageProvider` `"ipfs" | "cloud" | "none"`，以及证明 URI / QR 引用）。`onboarding_app_registration_completed` Webhook 载荷中也会包含此内容。

#### `manualReviewLog`
**类型：** Object 数组
**必填：** 否

工作人员人工核验决定及 `adminOverride` 状态变更的不可变审计记录（审核人 ID、原状态、新状态、原因/备注和时间戳）。

#### `createdAt`
**类型：** Date
**必填：** 是

应用注册的创建时间。

#### `updatedAt`
**类型：** Date
**必填：** 是

应用注册的最后更新时间。

### 对象示例

```json
{
  "_id": "app_registration_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "smartLink": "smart_link_123456789",
  "status": "COMPLETED",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "emailValidation": "email_validation_123456789",
  "phoneValidation": "phone_validation_123456789",
  "biometricValidation": "biometric_validation_123456789",
  "documentValidation": "document_validation_123456789",
  "zelfKey": {
    "enabled": true,
    "mode": "human_id",
    "outputFormat": "qr_code",
    "storageProvider": "cloud"
  },
  "manualReviewLog": [],
  "ipAddress": "192.168.1.1",
  "userAgent": "Mozilla/5.0...",
  "expiresAt": "2024-01-15T11:30:00Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "completedAt": "2024-01-15T10:32:00Z"
}
```
