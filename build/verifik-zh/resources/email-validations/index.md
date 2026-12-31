# 邮箱验证

> 处理并验证用户邮箱地址的核心验证系统

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/email-validations/
### 概述

邮箱验证是 Verifik 的核心验证系统，在身份验证和注册过程中处理并验证用户的邮箱地址。您可以把它看作安全检查点，通过安全验证码核实邮箱归属，确保用户就是其声称的本人。

### 邮箱验证的工作原理

每个邮箱验证代表一次处理用户所提交邮箱地址的验证会话。当用户在注册、登录或账户验证过程中输入邮箱时，Verifik 会创建一个邮箱验证，发送安全验证码并确认邮箱归属。

目前，邮箱验证支持以下类型：

* **validation** - 标准邮箱验证流程
* **login** - 用于用户身份验证的邮箱验证
* **onboarding** - 用于新用户注册的邮箱验证
* **oneTimeLink** - 一次性访问链接验证

### 邮箱验证跟踪的内容

邮箱验证是处理邮箱核验各个方面的综合验证系统：

#### 邮箱信息
* 邮箱地址与归属验证
* 用户姓名和联系方式
* 项目和客户端关联
* 验证方式和安全设置

#### 核验流程
* 一次性密码（OTP）的生成与发送
* 邮件发送状态与送达确认
* 验证码校验与验证尝试
* 过期与安全管理

#### 安全功能
* 速率限制与防滥用
* 安全的验证码生成与校验
* 送达跟踪与确认
* 欺诈检测与防范

### API 接口

#### 创建邮箱验证
```http
POST https://api.verifik.co/v2/email-validations
```

#### 列出所有邮箱验证
```http
GET https://api.verifik.co/v2/email-validations
```

#### 获取邮箱验证
```http
GET https://api.verifik.co/v2/email-validations/{validationId}
```

#### 确认邮箱验证
```http
POST https://api.verifik.co/v2/email-validations/{validationId}/validate
```

### 邮箱验证对象结构

```json
{
  "id": "email_validation_123456789",
  "email": "user@example.com",
  "status": "completed",
  "type": "validation",
  "verificationCode": "123456",
  "attempts": 1,
  "maxAttempts": 3,
  "expiresAt": "2024-01-15T11:30:00Z",
  "deliveryStatus": "delivered",
  "validatedAt": "2024-01-15T10:32:00Z",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### 使用场景

- **用户身份验证**：验证邮箱归属，确保登录安全
- **账户注册**：在注册时确认邮箱地址
- **重置密码**：验证邮箱归属以找回密码
- **安全**：通过邮箱验证增强账户安全
