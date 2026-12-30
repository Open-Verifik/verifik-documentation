---
id: smart-enroll-self-hosted
title: "SmartEnroll: Self Hosted"
sidebar_label: "SmartEnroll：自托管"
description: "以编程方式访问 SmartEnroll 功能，构建自定义 KYC 和开户流程"
slug: /smart-enroll-self-hosted
---

import { ClipboardList, Workflow, Palette, Link as LinkIcon, BarChart3, Shield } from 'lucide-react';
import CodeExamples from '@site/src/components/CodeExamples';
import ThemeToggle from '@site/src/components/ThemeToggle';

# SmartEnroll: Self-Hosted

**SmartEnroll API** 提供对 SmartEnroll 全部功能的编程访问，让您构建与现有系统无缝集成的自定义 KYC 和开户流程。适合需要更多掌控用户体验或希望将开户集成到现有应用的企业。

## 概述

SmartEnroll API 让您以编程方式创建和管理 KYC（Know Your Customer）项目，具备与 SmartEnroll 界面相同的强大核验能力，并完全由 API 控制。版本 3 引入精简的分步配置流程，在保持灵活性和可控性的同时，更易于构建自定义开户流程。

无论是个人（个人 KYC）还是企业（企业 KYB）开户，SmartEnroll API 都提供结构化方式来收集用户信息、核验证件、执行生物识别检查并与现有系统集成。

## 主要功能

<div className="features-grid">
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><ClipboardList size={20} style={{display: 'inline', marginRight: '8px'}} />Project Management</h3>
      </div>
      <div className="card__body">
        <p>Create and manage KYC projects with full control over configuration, branding, and verification steps.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Workflow size={20} style={{display: 'inline', marginRight: '8px'}} />Project Flows</h3>
      </div>
      <div className="card__body">
        <p>Configure verification flows with document scanning, biometric verification, and background checks.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable project branding to match your brand identity and user experience requirements.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><LinkIcon size={20} style={{display: 'inline', marginRight: '8px'}} />API Integration</h3>
      </div>
      <div className="card__body">
        <p>Seamless integration with your existing systems through RESTful APIs and webhook notifications.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><BarChart3 size={20} style={{display: 'inline', marginRight: '8px'}} />Real-time Updates</h3>
      </div>
      <div className="card__body">
        <p>Step-by-step project configuration with real-time updates and validation feedback.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Shield size={20} style={{display: 'inline', marginRight: '8px'}} />Security First</h3>
      </div>
      <div className="card__body">
        <p>Enterprise-grade security with JWT authentication and comprehensive data protection compliance.</p>
      </div>
    </div>
  </div>
</div>

---

## 快速入门

### 身份认证

所有 API 请求都需要有效的 JWT 令牌。请在 Authorization 标头中包含令牌：

```http
Authorization: Bearer <your_jwt_token>
```

### 基础 URL

-   **生产环境与沙盒模式**：`https://api.verifik.co`

:::tip 沙盒模式
没有单独的预发布或沙盒主机。所有 SmartEnroll API 调用都指向 `https://api.verifik.co`。如需在不消耗额度的情况下测试，请在 Smart-Agent 中为账户开启**沙盒模式**。参阅 [MAU 计量与沙盒模式](/verifik-zh/access/usage-mau-and-sandbox)。
:::

### 快速入门示例

以下是使用 API 列出所有项目的简单示例：

<CodeExamples
url="/v3/projects"
method="GET"
query={{
  page: 1,
  limit: 10
}}
/>

### API 资源

SmartEnroll API 提供两个主要资源：

#### 项目

管理 KYC 项目，全面掌控配置、品牌和核验设置。

-   **[列出项目](/verifik-zh/resources/projects/list-all-projects)** - 获取所有项目
-   **[获取项目](/verifik-zh/resources/projects/retrieve-a-project)** - 获取项目详情
-   **[创建项目](/verifik-zh/resources/projects/projects-create)** - 创建新项目
-   **[更新项目](/verifik-zh/resources/projects/update-a-project)** - 更新项目配置
-   **[删除项目](/verifik-zh/resources/projects/projects-delete)** - 移除项目

#### 项目流程

配置核验流程并管理项目专属设置。

-   **[更新项目流程](../resources/project-flows/project-flows-update)** - 更新核验流程设置
-   **[删除项目流程](../resources/project-flows/project-flows-delete)** - 移除项目流程

---

## 响应格式

所有 API 响应均采用一致的格式：

### 成功响应

```json
{
    "data": {
        // Response data
    },
    "total": 0,
    "limit": 0,
    "page": 0,
    "pages": 0
}
```

### 错误响应

```json
{
    "message": "Error description",
    "code": "ERROR_CODE"
}
```

---

## 速率限制

-   **项目操作**：每用户每分钟 100 次请求
-   **项目流程操作**：每用户每分钟 50 次请求
-   **证件核验**：每用户每分钟 20 次请求
-   **生物识别核验**：每用户每分钟 10 次请求
-   **背景调查**：每用户每分钟 5 次请求

---

## 构建 KYC 项目

SmartEnroll 版本 3 为创建个人 KYC（Know Your Customer）项目提供结构化的 6 步流程。每一步都建立在前一步之上，让您逐步配置开户流程。

### 了解项目目标对象

开始之前，请先了解两种项目类型：

-   **个人（KYC）** - 用于个人用户开户
-   **企业（KYB）** - 用于公司及其法定代表人开户 _（见单独文档）_

本指南重点介绍**个人 KYC 项目**。

---

## 步骤 1：基本设置

第一步为 KYC 项目奠定基础，包括项目基本信息、合规详情以及隐私法规要求的数据保护设置。

### 您将配置的内容

-   **项目名称** - KYC 项目的描述性名称
-   **允许的国家** - 用户可完成开户的国家。使用具体国家名称，或使用 `"All"` 允许所有国家。此白名单与证件接受设置（第 3 步）相互独立。
-   **联系邮箱** - 用于项目相关沟通的邮箱地址
-   **隐私与条款 URL** - 隐私政策和服务条款链接
-   **数据保护信息** - 数据保护官详情（GDPR 合规要求）

### Example: Create a Basic Project

<CodeExamples
url="/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["All"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    target: "personal"
  }}
/>

:::tip 数据保护信息
为符合 GDPR 等隐私法规，`dataProtection` 字段为必填。请确保提供准确的数据保护官或隐私联系人信息。
:::

---

## 步骤 2：注册表单

配置用户开始开户时需要收集的信息。此步骤决定证件核验前的初始数据收集。

### 您将配置的内容

-   **收集全名** - 是否收集用户全名（必填）
-   **姓名格式** - 以单个字段或名/姓分开字段收集
-   **收集邮箱** - 是否收集并验证邮箱地址
-   **邮件网关** - 验证邮件的发送方式（Mailgun 或无）
-   **收集电话** - 是否收集并验证电话号码
-   **电话网关** - 验证码的发送方式（短信、WhatsApp、两者或无）
-   **附加字段** - 针对业务需求的自定义字段
-   **隐私与条款显示** - 是否显示同意复选框

### Example: Configure Sign-Up Form

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info 姓名格式选项

-   **together** - 全名使用单个字段（如 "John Doe"）
-   **separate** - 名和姓分开填写

请根据地区要求和用户体验偏好选择。
:::

---

## 第 3 步：证件核验

配置用户如何核验身份证件。此步骤对 KYC 合规和身份核验至关重要。

### 您将配置的内容

-   **证件步骤要求** - 证件核验为必需、可选或跳过
-   **尝试次数限制** - 最多上传次数（1-5）
-   **证件类型** - 各国家接受的证件（政府身份证、护照、驾照）
-   **核验方式** - 证件的验证方式（扫描、上传或两者）
-   **高级核验** - 信息核验、筛查或犯罪记录等附加检查

### 证件类别

对于个人 KYC，您可以配置以下证件类型：

-   **government_id** - 政府签发的身份证件
-   **passport** - 国际护照
-   **license** - 驾驶证

### Example: Configure Document Verification

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        document: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              },
              {
                active: true,
                documentCategory: "license",
                documentTemplates: []
              }
            ]
          },
          {
            country: "Canada",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::warning 各国家的证件类型
未跳过证件步骤时，每个国家必须至少有一个启用的证件配置。请根据各国常用证件进行配置。`allowedCountries` 中的 `"All"` **不会**自动创建 `documentTypes` 行，请逐个添加国家配置块。
:::

:::info 目录为空与配置不完整的区别
目录为空的提示表示该**国家 + 类别**没有已批准的提示模板（包括全局 `World` 模板）。例如，**美国**通常没有 `government_id` 模板，但在 `license` 下有许多州驾照。配置不完整的错误表示某一国家行的 `country` 为空，或启用的类别没有有效模板。请在每一行选择国家，并让空类别保持未启用。
:::

:::tip 语言与 OTP 邮件
在项目上设置 `defaultLanguage`（例如 `"es"`），当省略 `language` 时，新注册者和 OTP 邮件将使用该语言。通过 API 创建应用注册或邮箱验证时，仍可显式传入 `language: "es"`。托管的 SmartEnroll SDK 使用项目默认语言，随后在 OTP 请求中发送注册者当前的界面语言。在邮件模板编辑器中自定义西班牙语文案只会保存覆盖内容。
:::

### 步骤要求

-   **mandatory** - 用户必须完成证件核验才能继续
-   **optional** - 用户可选择跳过证件核验
-   **skip** - 流程中不包含证件核验

---

## 步骤 4：活体检测

配置生物识别核验，确保用户在开户时真人在场。此步骤使用人脸识别和活体检测来防范欺诈。

### 您将配置的内容

-   **活体检测步骤要求** - 生物识别核验为必需、可选或跳过
-   **尝试次数限制** - 活体检测最多尝试次数（1-5）
-   **活体分数** - 确认用户为真人的最低分数（0.52 - 0.90）
-   **比对分数** - 人脸与证件照片匹配的最低分数（`0.65`–`0.95`，默认 `0.85`）。印刷证件照（磨损的哥伦比亚 cédula 及其他国家的类似证件）与实时自拍比对时分数通常较低；`0.65` 是托管版的最低下限，前提是您接受更高的误接受风险。
-   **搜索模式** - 速度与准确度的权衡（FAST 或 ACCURATE）

### Example: Configure Liveness Detection

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        liveness: "mandatory"
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::tip 活体检测分数

-   **minScore（建议 0.65）** - 较低分数适用于低质量摄像头，但可能增加误报
-   **searchMinScore（建议 0.80）** - 较高分数可提升人脸与证件的匹配效果，但要求更好的图像质量

从推荐值开始，再根据安全要求和用户反馈进行调整。
:::

### 搜索模式

-   **FAST** - 速度优化，适合大多数场景
-   **ACCURATE** - 较慢但更精确，建议用于高安全性应用

---

## 步骤 5：集成

将 KYC 项目连接到外部系统，配置用于实时通知的 Webhook，并设置开户后的重定向。

### 您将配置的内容

-   **重定向 URL** - 用户完成开户后跳转的地址（必填）
-   **Webhook** - 接收实时开户事件的端点
-   **黑名单集成** - 连接外部数据库以阻止注册
-   **API 集成** - 连接您的客户数据库以验证数据

### Example: Configure Integrations

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: "64b2c3d4e5f678901234567",
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info 黑名单集成
黑名单功能允许连接外部数据库。在该数据库中找到的用户将无法完成开户。将 `source` 设为 "API" 或 "CSV"，并配置相应的连接信息。
:::

### 集成来源

-   **NONE** - 无外部集成
-   **API** - 连接到 RESTful API 端点
-   **CSV** - 上传 CSV 文件（即将推出）

### 集成策略

-   **none** - 允许所有用户注册
-   **blacklist** - 阻止在外部数据库中找到的用户注册

---

## 步骤 6：用户界面自定义

自定义开户流程的外观，使其符合您的品牌形象。此步骤可选，但建议完成以获得流畅的用户体验。

### 您将配置的内容

-   **Logo** - 公司标志（显示在顶部）
-   **背景颜色** - 主背景颜色
-   **按钮颜色** - 主要按钮颜色
-   **按钮文字颜色** - 按钮上文字的颜色
-   **标题颜色** - 标题和页眉的颜色
-   **文字颜色** - 正文颜色
-   **图片** - 背景或装饰图片
-   **图片背景色** - 图片区域的背景颜色

### Example: Configure Branding

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: "https://example.com/background.jpg"
    }
  }}
/>

:::tip 配色指南

-   为保证无障碍访问，文字与背景应使用高对比度
-   在桌面和移动设备上测试配色方案
-   确保按钮颜色在背景中足够醒目
-   选择颜色时参考您的品牌规范
    :::

---

## 完整项目示例

以下完整示例展示如何通过单个请求创建配置齐全的 KYC 项目：

<CodeExamples
url="/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["United States", "Canada"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    target: "personal",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: ""
    },
    projectFlow: {
      target: "personal",
      type: "onboarding",
      status: "draft",
      version: 3,
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      },
      steps: {
        document: "mandatory",
        liveness: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      },
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: null,
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

---

## 项目生命周期管理

### 激活项目

配置完所有步骤后，更改项目状态使其上线：

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    status: "active",
    projectFlow: {
      status: "active"
    }
  }}
/>

### 项目状态值

-   **draft** - 项目配置中，最终用户无法访问
-   **active** - 项目已上线并接受用户注册
-   **paused** - 项目暂时停用，不接受新注册

:::warning 激活之前
在将状态设为 "active" 之前，请确保所有必需步骤均已正确配置并测试。如果必需步骤缺失或配置错误，用户将无法完成开户。
:::

---

## 集成模式

### 渐进式配置

按照 SmartEnroll 界面的流程逐步构建项目：

1. 使用基本信息**创建**项目
2. **配置**注册表单字段
3. **设置**证件核验
4. **启用**活体检测
5. **连接**集成和 Webhook
6. **自定义**品牌和外观
7. **激活**项目

这种方式可在每一步提供更好的错误处理和验证。

### 单次请求配置

如果已准备好全部配置，可通过一次 API 调用创建完整项目。适用于：

-   自动创建项目
-   基于模板的部署
-   从其他系统迁移

:::tip 最佳实践
手动或通过界面构建项目时使用渐进方式；自动化和模板场景使用单次请求方式。
:::

---

## 支持

如需技术支持和 API 文档方面的帮助：

-   **文档**：访问我们的[开发者门户](https://docs.verifik.co)
-   **支持**：联系我们的支持团队
-   **状态**：查看我们的 [API 状态页面](https://ai.verifik.co/smart-monitor/status-check)

:::tip 获取帮助
联系支持时，请提供项目 ID、API 端点以及请求/响应详情，以便更快获得帮助。
:::

:::warning 重要
在部署到生产环境之前，请务必在开发环境中充分测试集成。
:::
