# 应用注册

> 管理用户注册会话和开户流程

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/app-registrations/
### 概述

应用注册（App Registrations）是 Verifik 系统中的单个用户会话，让用户完成您在项目流程中配置的**开户和核验流程**。可以将其理解为用户在您的新用户注册系统中的实际旅程。

### 应用注册的工作原理

每个应用注册代表单个用户使用您配置的项目流程**创建账户并核验身份**的一次尝试。当有人希望**首次在您的系统中注册**时，Verifik 会创建一个应用注册，以跟踪其在各核验步骤中的进度。

目前，应用注册适用于：

* **onboarding** - 供新用户注册并创建账户

### 应用注册跟踪的内容

应用注册全面跟踪新用户的核验流程：

#### 用户进度：
* 注册表单完成情况
* 证件核验状态（身份证、护照、驾照）
* 生物识别核验结果（自拍 + 活体检测）
* 基本信息收集进度
* 自定义表单和签名
* 犯罪记录核验结果

#### 安全监控：
* 风险信号和安全隐患
* 失败的验证尝试
* 访问控制与尝试跟踪
* 欺诈检测与防范

### API 接口

#### 创建应用注册
```
POST https://api.verifik.co/v2/app-registrations
```

#### 列出所有应用注册
```
GET https://api.verifik.co/v2/app-registrations
```

#### 获取应用注册
```
GET https://api.verifik.co/v2/app-registrations/{id}
```

#### 同步应用注册状态
```
PUT https://api.verifik.co/v2/app-registrations/{id}/sync
```

#### 重新发送应用注册链接
```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

当用户中途离开流程时，可用此接口生成新的 SmartEnroll 托管 URL。参见[恢复未完成的注册](/verifik-zh/smartenroll/resume)。

### 应用注册对象结构

```json
{
  "id": "reg_123456789",
  "userId": "user_123456789",
  "projectId": "proj_123456789",
  "flowId": "flow_123456789",
  "status": "completed",
  "steps": [
    {
      "type": "personal_info",
      "status": "completed",
      "timestamp": "2024-01-15T10:30:00Z"
    },
    {
      "type": "document_verification",
      "status": "completed",
      "timestamp": "2024-01-15T10:32:00Z"
    },
    {
      "type": "biometric_verification",
      "status": "completed",
      "timestamp": "2024-01-15T10:35:00Z"
    }
  ],
  "verificationResults": {
    "documentVerification": "passed",
    "biometricVerification": "passed",
    "livenessDetection": "passed"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "completedAt": "2024-01-15T10:35:00Z"
}
```

### 使用场景

- **用户开户**：完成新用户注册与核验
- **身份核验**：通过多种方式核验用户身份
- **合规**：满足用户核验的监管要求
- **防范欺诈**：检测并防止欺诈性注册
