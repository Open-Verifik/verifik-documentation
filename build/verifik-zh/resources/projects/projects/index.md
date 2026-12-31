# 项目

> 项目是您 Verifik 系统的基础，包含有关贵公司的所有重要信息

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/projects/projects/
### 概述

项目是您 Verifik 系统的基础，包含有关贵公司或组织的所有重要信息，供您的所有验证服务使用。您可以把它看作公司资料，确保在使用 Verifik 服务时，您的品牌得到正确且合法的呈现。

### 项目的工作原理

每个项目都是承载贵公司身份、品牌和法律信息的容器。当用户进行验证流程时，Verifik 会使用您的项目设置来展示品牌、发送通信并确保符合法律要求。

### 项目存储的内容

项目是全面的公司资料，定义您的品牌向用户呈现的各个方面：

#### 公司标识
* 贵公司的名称和联系信息
* 法定地址和业务详情
* 用于支持和沟通的联系邮箱
* 隐私政策和服务条款链接

#### 品牌与设计
* 公司徽标和视觉形象
* 按钮、文本和背景的配色方案
* 自定义图像及其位置
* 验证界面的整体外观和风格

#### 法律与合规
* 隐私政策要求
* 条款与条件链接
* 数据保护官信息
* 法规合规设置

### API 接口

#### 创建项目
```
POST https://api.verifik.co/v2/projects
```

#### 列出所有项目
```
GET https://api.verifik.co/v2/projects
```

#### 获取项目
```
GET https://api.verifik.co/v2/projects/{projectId}
```

#### 更新项目
```
PUT https://api.verifik.co/v2/projects/{projectId}
```

### 项目对象结构

```json
{
  "id": "proj_123456789",
  "name": "My Company",
  "description": "Company verification project",
  "logo": "https://example.com/logo.png",
  "primaryColor": "#0066CC",
  "secondaryColor": "#FFFFFF",
  "contactEmail": "support@mycompany.com",
  "privacyPolicyUrl": "https://mycompany.com/privacy",
  "termsOfServiceUrl": "https://mycompany.com/terms",
  "dataProtectionOfficer": {
    "name": "John Doe",
    "email": "dpo@mycompany.com",
    "address": "123 Main St, City, State"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 使用场景

- **品牌一致性**：确保您的品牌在所有验证流程中正确呈现
- **法律合规**：满足数据保护的监管要求
- **用户体验**：为您的用户提供流畅且具有品牌特色的体验
- **多租户支持**：为不同业务部门管理多个项目
