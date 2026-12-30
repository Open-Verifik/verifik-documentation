# App Login 对象

> App Login 对象表示用户认证会话

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/the-app-login-object/
### 概述

App Login 对象表示 Verifik 中的用户认证会话。它跟踪登录尝试，并将其与特定的验证方式（邮箱、电话或生物识别）关联。

### 属性

#### `client`
**类型：** string（引用 ID）
**必填：** 是

与此登录请求关联的客户 ID。

#### `name`
**类型：** String
**必填：** 否

登录会话的名称（可选）。

#### `status`
**类型：** String
**必填：** 否

登录请求的状态（例如 pending、completed、failed）。

#### `project`
**类型：** string（引用 ID）
**必填：** 是

与此登录请求关联的项目 ID。

#### `projectFlow`
**类型：** string（引用 ID）
**必填：** 是

定义此登录流程配置的 ProjectFlow ID。

#### `type`
**类型：** String
**必填：** 是

所尝试的登录类型。必须为以下之一：
* `email`
* `phone`
* `faceLiveness`

#### `emailValidation`
**类型：** string（引用 ID）
**必填：** 否

使用邮箱登录时，对 EmailValidation 对象的引用。

#### `phoneValidation`
**类型：** string（引用 ID）
**必填：** 否

使用电话登录时，对 PhoneValidation 对象的引用。

#### `biometricValidation`
**类型：** string（引用 ID）
**必填：** 否

使用生物识别登录时，对 BiometricValidation 对象的引用。

#### `face`
**类型：** string（引用 ID）
**必填：** 否

对 IdentityImage 对象的引用，用于人脸识别或活体检测。

#### `accessControlLog`
**类型：** string（引用 ID）
**必填：** 否

对 AccessControlLog 对象的引用，用于记录与此登录相关的访问控制操作。

### 对象示例

```json
{
  "_id": "66e464acbad79f3a380d408f",
  "client": "5f43a1b5e4b0d51d5b6f3e57",
  "name": "Login for Project A",
  "status": "completed",
  "project": "5f43a1b5e4b0d51d5b6f3e58",
  "projectFlow": "5f43a1b5e4b0d51d5b6f3e59",
  "type": "email",
  "emailValidation": "5f43a1b5e4b0d51d5b6f3e60",
  "phoneValidation": null,
  "biometricValidation": null,
  "face": null,
  "accessControlLog": "5f43a1b5e4b0d51d5b6f3e61",
  "createdAt": "2024-09-13T16:13:32.942Z",
  "updatedAt": "2024-09-13T16:13:32.942Z"
}
```
