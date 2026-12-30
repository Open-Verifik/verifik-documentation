# 创建应用登录

> 应用登录通过验证方式自动创建

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-an-app-login/
### 概述

您不能直接创建 `AppLogin` 实例。当用户执行 **Project > ProjectFlow** 中定义的验证方式时，AppLogin 会自动生成，并与登录过程中使用的验证方式关联。

### 验证方式

AppLogin 通过以下验证方式自动创建：

#### 邮箱验证

AppLogin 将包含 `emailValidation` 字段，用于记录与邮箱相关的认证详情。

**步骤：**

1. 用户通过邮件收到 OTP（一次性密码）
2. 用户在登录页面输入 OTP，或通过[确认邮箱验证](/verifik-zh/resources/validate-an-email-validation) API 进行验证
3. 验证通过后，将创建 `type: email` 的 AppLogin 对象

See: [Email Access Example](/verifik-zh/resources/email-access-example)

#### 手机验证

AppLogin 将包含 `phoneValidation` 字段，用于记录电话认证。

**步骤：**

1. 用户通过短信收到 OTP
2. 用户输入 OTP 登录，或通过[确认电话验证](/verifik-zh/resources/validate-a-phone-validation) API 进行验证
3. OTP 验证通过后，将创建 `type: phone` 的 AppLogin 对象

#### 生物识别验证

AppLogin 将包含 `biometricValidation` 字段，用于记录生物识别认证事件。

**步骤：**

1. 用户提供生物特征数据（例如人脸识别、指纹）
2. 生物识别数据通过网页应用中的活体检测，或通过[确认应用登录生物识别验证](/verifik-zh/resources/validate-an-app-login-biometric-validation) API 进行验证
3. 验证成功后，将生成 `type: faceLiveness` 的 AppLogin 对象

### 说明

由于 AppLogin 会在与 **ProjectFlow** 的登录方式（邮箱、电话或生物识别）交互过程中自动创建，您无需手动创建。请重点确保在登录流程中实施了正确的验证方式。
