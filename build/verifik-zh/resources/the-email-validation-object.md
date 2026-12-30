# Email Validation 对象

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/the-email-validation-object/
### 概述

Email Validation 对象表示您的 Verifik 项目中的邮箱地址验证流程。该对象包含跟踪和管理邮箱验证请求所需的全部信息。

### 属性

#### `client`

**类型：** string（引用 ID）
**必填：** 可选

拥有此邮箱验证的客户端账户。系统会根据您的身份验证令牌自动设置。

#### `project`

**类型：** string（引用 ID）
**必填：** 可选

执行此邮箱验证的项目，即创建项目时生成的 `_id`。

#### `projectFlow`

**类型：** string（引用 ID）
**必填：** 必填

执行此邮箱验证的项目流程，即创建项目流程时生成的 `_id`。

#### `status`

**类型：** String
**必填：** 必填

邮箱验证流程的当前状态。可以是：

* `"new"` - 验证请求已创建但尚未处理（默认）
* `"sent"` - 验证邮件已发送给用户
* `"validated"` - 邮箱验证成功完成
* `"expired"` - 验证码已过期
* `"failed"` - 验证失败或被拒绝

#### `email`

**类型：** String
**必填：** 必填

正在验证的邮箱地址。空格会自动去除，并转换为小写。

#### `type`

**类型：** String
**必填：** 必填

所执行的邮箱验证类型：

* `"validation"` - 标准邮箱验证
* `"login"` - 用于登录的邮箱验证
* `"onboarding"` - 用于新用户注册的邮箱验证
* `"oneTimeLink"` - 一次性访问链接验证

#### `validationMethod`

**类型：** String
**必填：** 必填

邮箱验证使用的方式：

* `"verificationCode"` - 通过邮件发送的 OTP 验证码
* `"oneTimeLink"` - 通过邮件发送的一次性链接

#### `verificationCode`

**类型：** String
**必填：** 可选

为邮箱验证生成的 OTP 验证码（仅当 `validationMethod` 为 `"verificationCode"` 时出现）。

#### `expiresAt`

**类型：** Date
**必填：** 可选

验证码的过期日期和时间。

#### `redirectUrl`

**类型：** String
**必填：** 可选

验证成功后重定向的 URL。

#### `webhookUrl`

**类型：** String
**必填：** 可选

用于验证状态通知的 Webhook URL。

#### `identityUrl`

**类型：** String
**必填：** 可选

用于额外验证步骤的身份核验 URL。

#### `requires2FA`

**类型：** Boolean
**必填：** 可选

表示是否需要双重认证的标志。

#### `ipAddress`

**类型：** String
**必填：** 可选

执行验证的用户的 IP 地址。

#### `attempts`

**类型：** Number
**必填：** 可选

已进行的验证尝试次数。

#### `maxAttempts`

**类型：** Number
**必填：** 可选

允许的最大验证尝试次数。

#### `createdAt`

**类型：** Date
**必填：** 必填

邮箱验证的创建时间。

#### `updatedAt`

**类型：** Date
**必填：** 必填

邮箱验证的最后更新时间。

#### `validatedAt`

**类型：** Date
**必填：** 可选

邮箱验证成功完成的时间。

### 对象示例

```json
{
  "_id": "email_validation_123456789",
  "client": "client_123456789",
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "status": "validated",
  "email": "user@example.com",
  "type": "validation",
  "validationMethod": "verificationCode",
  "verificationCode": "123456",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "attempts": 1,
  "maxAttempts": 3,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:00Z",
  "validatedAt": "2024-01-15T10:32:00Z"
}
```
