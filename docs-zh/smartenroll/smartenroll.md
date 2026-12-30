---
id: smartenroll
title: "SmartEnroll"
description: "提供安全顺畅用户开户体验的无代码解决方案"
slug: /smartenroll
---

import { Mail, Phone, ScanFace, FileText, Database, Palette } from 'lucide-react';

# SmartEnroll

**SmartEnroll** 是一款无代码解决方案，旨在提供安全顺畅的用户开户体验。企业可在一个品牌化流程中结合邮箱、电话和生物识别核验、证件验证、AML 筛查、证件篡改检查等功能，无需复杂的自定义界面开发。

:::tip 托管与自托管对比
本指南介绍如何在 [Smart-Agent](https://ai.verifik.co/smart-enroll/projects) 中配置**托管 SmartEnroll 流程**。需要完全控制后端或自定义前端界面？请参阅 [SmartEnroll API 指南](/verifik-zh/smartenroll/smartenroll-api-companion)和 [SmartEnroll 自托管](/verifik-zh/smart-enroll-self-hosted)。
:::

## 概述

SmartEnroll 提供全面的 KYC（Know Your Customer）解决方案，在保持最高安全标准的同时简化用户开户流程。平台提供完整的核验工具套件，包括第 2 步的**证件活体检测**和集成的 <strong>HumanID（HumanAuthn）</strong>零知识生物识别凭证，可通过控制台、REST API 或 [Verifik MCP](/verifik-zh/ai/mcp) 自定义。

:::info HumanID（HumanAuthn）现已统一集成到 SmartEnroll
**HumanAuthn** 现已直接内置于 SmartEnroll ProjectFlows（`projectFlow.humanAuthn`、`projectFlow.liveness.kycType` 和 `projectFlow.storage.provider: "ipfs" | "cloud" | "none"`）。启用后，完成 SmartEnroll 流程会自动生成保护隐私的 **HumanID** 凭证（附加到 `AppRegistration.zelfKey`，并在 `onboarding_app_registration_completed` 中发送），无需运行单独的产品流程。
:::

:::tip 第 2 步自动证件活体检测
启用 `projectFlow.documents.documentLiveness` 可在证件拍摄时自动运行 4 条管线的呈现攻击检测（屏幕翻拍、打印复印件、照片替换、数字篡改）。检测失败会先发送 `onboarding_document_liveness_failed`，再返回 HTTP `409 document_liveness_failed`；通过则将 `documentLiveness` 取证摘要直接附加到 `DocumentValidation` 记录。
:::

## 主要功能

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Mail size={20} style={{display: 'inline', marginRight: '8px'}} />Email Verification</h3>
      </div>
      <div className="card__body">
        <p>Validate email addresses with OTP verification to ensure authentic user registration.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Phone size={20} style={{display: 'inline', marginRight: '8px'}} />Phone Verification</h3>
      </div>
      <div className="card__body">
        <p>Verify phone numbers via SMS and WhatsApp for secure user authentication.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><ScanFace size={20} style={{display: 'inline', marginRight: '8px'}} />Biometric Verification</h3>
      </div>
      <div className="card__body">
        <p>Advanced facial recognition and liveness detection for secure identity verification.</p>
      </div>
    </div>
  </div>
</div>

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><FileText size={20} style={{display: 'inline', marginRight: '8px'}} />Document Scanning &amp; Liveness</h3>
      </div>
      <div className="card__body">
        <p>Scan government-issued documents and detect screen replays, printed copies, portrait swaps, and digital edits with <a href="/verifik-zh/resources/document-liveness">Document Liveness</a>.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Database size={20} style={{display: 'inline', marginRight: '8px'}} />Database Screening</h3>
      </div>
      <div className="card__body">
        <p>Comprehensive background checks against government databases and blacklists.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable interface to match your brand identity and requirements.</p>
      </div>
    </div>
  </div>
</div>

---

## 设置指南

按以下 7 个步骤配置您的 SmartEnroll 项目：

### 1. 基本配置

<img src="/img/smartenroll/smart-enroll-basic-setup.png" alt="基本配置" />

#### 项目信息

本部分用于配置项目核心设置。每个字段都有特定用途：

-   **项目名称**：必填字段。该名称将用于 Verifik 生态系统内对项目的所有引用。
-   **允许的国家**：指定 KYC 流程适用的国家。可选择特定国家，或选择 **All**（全球）以允许所有国家注册。此白名单与证件接受设置（在证件步骤中配置）相互独立。
-   **邮箱**：与项目关联的邮箱地址，是所有相关沟通的联系点。
-   **隐私政策（URL）**：必填字段，提供隐私政策文档链接，确保符合当地和国际数据保护法律。
-   **条款与条件（URL）**：提供条款与条件的 URL，将在 KYC 过程中向最终用户显示。

#### 数据保护官（DPO）联系信息：

-   **负责人姓名**：项目法定代表人或指定数据保护官的姓名。
-   **邮箱**：负责数据保护与合规人员的邮箱地址。
-   **地址**：主要地址（可选）。
-   **国家、城市、邮政编码**：数据保护官的位置信息，可能出于监管要求而需要。

:::tip 重要说明
此设置阶段确保项目进入下一步之前，所有法律和基本配置均已就绪。
:::

---

### 2. 注册表单

<img src="/img/smartenroll/smart-enroll-signup.png" alt="注册表单配置" />

在此步骤中，配置注册过程中需要向最终用户收集的字段。

-   **全名**：姓名收集方式灵活，可选择：
    -   名和姓合并（单个输入框）。
    -   名和姓分开（两个独立输入框）。
-   **邮箱**：可选择“Validate”或“Don't validate”来决定是否验证邮箱地址。
-   **电话**：选择电话验证方式：
    -   WhatsApp
    -   短信
    -   两者（WhatsApp 和短信）
    -   不验证（跳过电话号码验证）。
-   **显示条款与条件**：开关，用于在注册过程中向最终用户显示条款与条件。
-   **显示隐私政策**：与条款与条件类似，在注册阶段显示隐私政策。
-   **角色和公司**：平台允许收集角色和公司信息等附加可选字段，可根据业务需要开启或关闭。

:::tip 重要说明
此步骤在灵活收集数据的同时，确保向用户展示必要的法律协议（条款和隐私政策）。
:::

---

### 3. 证件扫描

<img src="/img/smartenroll/smart-enroll-documents.png" alt="证件扫描配置" />

在此步骤中，配置用于身份核验的证件验证。

-   **有效证件**：平台支持扫描和核验多种政府签发证件。用户可选择 KYC 流程接受的证件类型，通常包括：
    -   政府身份证件
    -   护照
    -   驾驶证
-   **设置尝试次数限制**：定义流程锁定前允许的证件扫描失败次数，范围为 3 到 10 次。这对控制潜在欺诈和有效利用资源至关重要。

<img src="/img/smartenroll/smart-enroll-documents-verification-methods.png" alt="证件核验方式" />

-   **身份证件核验方式**：
    -   **选项 1**：上传身份证件的数字副本。
    -   **选项 2**：使用设备摄像头扫描实体证件进行实时核验。
-   **数据库筛查**：可针对政府数据库进行额外检查。您可以添加：
    -   **通过政府来源核验证件**：将提取的信息与官方记录比对，以核验证件真实性。
    -   **犯罪记录检查**：查询数据库，确认该人是否有犯罪记录。

:::tip 重要说明
在此步骤中设置证件认证方式，并通过外部检查增加一层安全保障。
:::

:::info 允许的国家与证件国家的区别
**允许的国家**（Basic setup）控制谁可以注册。**证件国家**（本步骤）控制您接受哪些国家和证件类别。没有可自动为所有国家创建证件配置的单一开关，请逐个添加国家配置块，并仅启用目录中有模板的类别。
:::

:::warning 目录为空按类别而定
““No documents found for this country in the catalog”针对的是**特定类别**（Government ID、License 或 Passport），不一定是整个国家。例如，**美国**可能没有 Government ID 模板，但在 **License** 下有许多**州驾照**。请让空类别保持未启用，并在有模板时启用 License（或 Passport）。如果国家行不完整或未选择国家，表单将阻止保存，直至您选择国家并保留至少一个有效的启用类别。
:::

---

### 4. 生物特征注册

<img src="/img/smartenroll/smart-enroll-liveness.png" alt="生物特征注册配置" />

**生物识别注册：** 流程中的生物识别核验部分，通过检查用户面部确认其在开户过程中真人在场。

-   **设置尝试次数限制**：指定用户在被阻止继续之前可以失败多少次活体检测，范围为 3 到 10 次。
-   **活体分数：** 自定义活体检测阈值。该分数决定系统核验生物识别输入来自真人而非静态图像或视频的严格程度。默认推荐值为 50%，可在大多数设备上获得最佳效果。
-   **比对分数：** 设置最终用户面部与所提供证件比对（1:1）的精度。分数越高，安全性越高，匹配标准越严格。托管版默认/推荐值为 **85%（`0.85`）**。托管版 SmartEnroll 允许 **`0.65`–`0.95`**；直接调用的人脸识别 API 接受 **`0.67`–`0.95`**。印刷证件照常常褪色、刮损或分辨率低，部分哥伦比亚 cédula 尤其差，其他国家也可能出现同样问题。实时自拍与印刷照片的比对分数低于实时与实时比对。降低至接近 **65%（`0.65`）** 可减少证件照较差的真实用户被误拒，但也会提高误接受风险。除非发现真实用户失败，否则请保持 `0.85`。

:::warning 安全须知
较高分数可提升安全性，但可能增加误拒率。请结合您的用户群测试，找到最佳平衡。人脸比对 API 不支持服务器端 `cropFace`，请发送以面部为主的图像或在客户端裁剪。
:::

如需在注册后以编程方式读取分数（populate、Webhook、阈值），请参阅 [SmartEnroll API 指南](/verifik-zh/smartenroll/smartenroll-api-companion)。

---

### 5. 连接数据库

此步骤用于将 KYC 流程与外部数据库集成，或使用 CSV 文件管理名单（如黑名单），可根据数据规模、类型和更新频率灵活选择。

#### 黑名单管理：上传 CSV 或通过 API 连接

##### 1. 上传黑名单（CSV）

<img src="/img/smartenroll/csv-blacklist.png" alt="上传 CSV 黑名单" />

-   **何时使用 CSV**：

    -   **静态或小型名单**：适合规模较小、不常变动的固定黑名单，例如由几百条已知欺诈者或被封禁实体组成的名单。
    -   **无数据库或系统简单**：如果您的组织没有动态数据库，或不想处理复杂的数据库集成，CSV 上传是简便的替代方案，尤其适合小型企业或技术资源有限的组织。
    -   **离线维护**：在网络受限的环境中，或对于手动管理名单（如使用 Excel 等离线工具）的企业，上传 CSV 可定期更新，无需始终在线的解决方案。

-   **工作原理**：

    -   用户可上传每次**最多 500 条**记录的 CSV 文件。这些记录代表您希望阻止访问系统的个人或实体。
    -   上传后，平台会使用该黑名单**限制名单上任何人的访问**，使其无法完成 KYC 流程。

-   **主要优势**：
    -   **简单**：无需设置 API 或持续更新数据库。可按需管理和上传 CSV。
    -   **低维护**：适合黑名单不常变更或更新的组织。
    -   **经济高效**：无需投资额外的基础设施或服务来动态管理数据库。

##### 2. 通过 API 连接：动态黑名单管理

<img src="/img/smartenroll/api-blacklist.png" alt="API 黑名单连接" />

-   **何时使用 API**：

    -   **动态且频繁更新的名单**：适合规模较大、不断变化或需要实时更新的黑名单，例如处理大量客户数据，或希望与第三方系统自动同步的组织。
    -   **集中式数据库**：对于已有集中式数据库或希望连接系统进行实时验证的企业，API 集成可确保在 KYC 过程中实时获取并应用黑名单数据。
    -   **多个来源**：如果黑名单需从多个外部来源或数据库汇总，API 可实现无缝集成。

-   **工作原理**：

    -   用户提供 **API 端点**，系统将用其动态获取黑名单数据。
    -   每当用户尝试注册或完成 KYC 流程时，系统都会查询 API，检查该人是否在黑名单中。
    -   API 连接确保黑名单的任何更改（新增或移除）立即反映到 KYC 流程中，无需人工干预。

-   **主要优势**：
    -   **实时更新**：API 连接确保黑名单始终为最新，更改或新条目即时反映。
    -   **高效**：对于需要管理大规模或频繁变动黑名单的企业，API 可简化流程，减少人工工作和潜在错误。
    -   **可扩展**：随着业务增长，API 连接可容纳更大数据集并与其他系统集成，适合更复杂的环境。

#### 集成

<img src="/img/smartenroll/smart-enroll-integrations.png" alt="项目连接配置" />

**Webhook 集成：**

-   用户还可配置 **Webhook**，在新增条目或黑名单人员尝试访问系统时接收通知，从而增强实时告警和监控能力。

**重定向 URL：**

-   完成 KYC 流程后，用户将跳转到您配置的特定 URL。该 URL 可按流程自定义（如跳转到控制台、后续操作或感谢页面）。

---

### 6. 自定义样式

<img src="/img/smartenroll/smart-enroll-user-interface.png" alt="样式自定义" />

本部分可全面自定义 KYC 流程的视觉元素：

-   **Logo**：用户可上传公司标志，在整个 KYC 流程中显示。
-   **图片**：用户可上传附加图片，使 KYC 流程更具个性化体验。
-   **颜色**：界面允许用户选择符合品牌形象的配色方案。可自定义项包括：
    -   标题颜色
    -   文本颜色
    -   按钮颜色
    -   背景颜色
    -   右侧背景色（用于特定界面组件）。
-   **核验外观**：为页面选择设计。最新设计为 **Pass**，可根据按钮颜色自动推算其他颜色。查看[其界面](/verifik-zh/smartenroll/new-screens)。

:::tip 重要说明
自定义可确保 Verifik 客户端应用与用户的品牌规范无缝一致。
:::

---

### 7. 邀请员工

<img src="/img/smartenroll/smart-enroll-invite-members.png" alt="员工邀请" />

-   **项目成员**：用户可邀请团队成员协作。每位成员可分配特定角色（如 "editor"），并获得项目内的相应权限。
-   **邀请成员**：用户可从工作区搜索并邀请新成员加入项目。

:::tip 重要说明
此功能提供团队协作和角色管理，提高项目效率。
:::

---

## 语言与邮件

### 注册者界面语言

在 **Basic setup** 中设置项目的 **Default language**（例如西班牙语）。尚未选择语言的新注册者将以该语言打开 SmartEnroll / SmartAccess。用户仍可随时通过**语言选择器**切换，选择会保存在浏览器中。

Priority: saved browser preference → project default language → browser locale → English.

### OTP / Verifik 邮件语言

在邮件模板编辑器中选择 **Español**（或其他语言）可**自定义该语言的文案**，但这本身**不会**强制所有邮件使用西班牙语。

正式环境的 OTP 邮件使用：

1. 注册者会话/API 请求中的 `language`（SDK 会发送当前界面语言），或
2. 省略 `language` 时使用项目的 **Default language**，或
3. 最后回退为 `en`。

当解析语言为 `es` 时，系统有默认西班牙语文案；在 Español 标签页中自定义为可选。可在该标签页使用 **Send Test** 预览，但这本身不会改变生产环境的发送语言。

:::note 客户端账户语言
在 Verifik 管理后台更改客户账户语言**不会**影响 SmartEnroll OTP 邮件语言。
:::

---

## 恢复未完成的注册

如果用户开始托管版 SmartEnroll 但未完成就离开，请保存 App Registration `_id`，稍后调用 `POST /v2/app-registrations/{id}/resend-link`，并将其重定向至 `data.link`。请勿重复使用过期的创建令牌，也不要用同一邮箱重新提交注册表单，否则会显示 **already registered**。

完整指南：[恢复未完成的注册](/verifik-zh/smartenroll/resume)。API：[重新发送 App Registration 链接](/verifik-zh/resources/app-registrations/resend-an-app-registration-link)。

---

## 最佳实践

### 安全建议

1. **设置适当的尝试次数限制**：根据安全要求和用户体验需求进行配置。
2. **使用推荐分数**：从推荐的生物识别分数开始，并根据测试结果调整。
3. **定期更新黑名单**：保持黑名单为最新，以维持安全效果。
4. **监控 Webhook 告警**：建立 Webhook 通知监控，以快速响应安全事件。

### 用户体验提示

1. **说明清晰**：向用户清楚说明哪些证件可接受。
2. **移动端优化**：许多用户在手机上完成开户，请确保 KYC 流程在移动设备上运行良好。
3. **品牌一致性**：使用自定义选项，在整个流程中保持品牌形象。
4. **充分测试**：上线前使用不同用户场景测试完整流程。

### 合规注意事项

1. **数据保护**：确保隐私政策和条款全面，并符合当地法规。
2. **文档记录**：保留 KYC 流程配置记录，以备审计。
3. **定期审查**：定期审查并更新 KYC 流程，以保持合规。

---

## 支持

如需技术支持和实施协助，请联系我们的支持团队或访问开发者门户。

:::tip 实用提示
从基本配置开始，随着对平台的熟悉逐步增加更多核验步骤。
:::

:::warning 重要
部署到生产环境前，请务必在沙盒环境中充分测试 KYC 流程。
:::
