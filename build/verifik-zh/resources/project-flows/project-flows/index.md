# 项目流程

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/project-flows/project-flows/
### 概述

项目流程是定义用户如何在您的系统中核验身份的蓝图。您可以把它看作一份说明书，明确告诉 Verifik 在验证过程中应遵循哪些步骤、收集哪些信息以及采用何种严格程度。

### 项目流程的工作原理

每个项目流程都是一个配置模板，定义了完整的用户验证过程。当有人想使用您的系统时，Verifik 会按照您的项目流程逐步执行，确保其满足您的安全与合规要求。

目前，项目流程支持以下类型：

* **onboarding** - 供新用户注册并创建账户
* **login** - 供现有用户访问您的系统

### 项目流程可配置的内容

项目流程是定义验证过程各个方面的综合配置系统：

#### 用户体验
* 显示哪些表单及其顺序
* 哪些信息必填、哪些可选
* 用户提交证件的方式
* 是否需要签名

#### 安全设置
* 谁可以访问您的系统（白名单/黑名单）
* 身份核验的严格程度
* 执行哪些安全检查
* 如何处理可疑活动

#### 集成选项
* 比对哪些数据库
* 使用哪些外部服务
* 如何处理验证失败
* 自定义业务逻辑和规则

### API 接口

#### 创建项目流程
```
POST https://api.verifik.co/v2/project-flows
```

#### 列出所有项目流程
```
GET https://api.verifik.co/v2/project-flows
```

#### 获取项目流程
```
GET https://api.verifik.co/v2/project-flows/{flowId}
```

#### 更新项目流程
```
PUT https://api.verifik.co/v2/project-flows/{flowId}
```

### 项目流程对象结构

```json
{
  "id": "flow_123456789",
  "name": "Standard Onboarding Flow",
  "type": "onboarding",
  "projectId": "proj_123456789",
  "steps": [
    {
      "type": "form",
      "name": "personal_info",
      "required": true,
      "fields": ["firstName", "lastName", "email", "phone"]
    },
    {
      "type": "document_verification",
      "name": "id_verification",
      "required": true,
      "documentTypes": ["passport", "drivers_license"]
    },
    {
      "type": "biometric_verification",
      "name": "selfie_verification",
      "required": true,
      "livenessDetection": true
    }
  ],
  "securitySettings": {
    "whitelistEnabled": false,
    "blacklistEnabled": true,
    "strictMode": true
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 使用场景

- **自定义 onboarding**：为新用户定义特定的验证步骤
- **合规要求**：满足身份核验的监管要求
- **风险管理**：根据用户类型配置不同的安全级别
- **集成灵活性**：针对不同业务需求定制验证流程
