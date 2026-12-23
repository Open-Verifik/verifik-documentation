---
id: smartaccess
title: SmartAccess
description: 安全高效地管理平台访问权限的无代码无密码认证解决方案
slug: /smartaccess
---

# SmartAccess

**SmartAccess** 是一款专为安全、顺畅的无密码登录而设计的无代码身份认证解决方案。借助该平台，企业可以轻松提供多种认证方式，包括电子邮件、手机号和生物识别验证，从而打造用户友好且安全可靠的登录体验。通过 SmartAccess，企业无需复杂的编码或基础设施开发即可快速集成这些认证能力。

<img src="/img/smartaccess/smartaccess-overview.png" alt="SmartAccess 概览" />

## 核心功能

### 1. 无密码认证

SmartAccess 支持多种无密码认证方式，兼顾高安全性与流畅的用户体验：

* **电子邮件验证：** 用户输入邮箱地址后，系统会向该邮箱发送一次性验证码（OTP）以完成身份认证。
* **手机号验证：** 用户输入手机号码后，系统会通过短信（SMS）或 WhatsApp 发送一次性验证码（OTP）以完成身份认证。
* **FIDO2 / WebAuthn 通行密钥（Passkeys）：** 基于硬件的 Face ID、Touch ID、Windows Hello 及安全密钥认证（`acr: "aal2"`）。
* **真实魔法链接（Magic Links）：** 单次有效的加密邮件登录链接，支持可选的同浏览器 Cookie 绑定与可配置有效期（TTL）。
* **RFC 6238 TOTP 验证器 MFA：** 可选或强制启用的身份验证器应用第二认证因素（Google Authenticator、1Password、Authy），提供 10 个一次性恢复码及管理员 MFA 重置功能。
* **生物识别认证：** 结合人脸识别（FR）与活体检测（LD），用户能够安全验证身份并提供真人活体证明。

### 基于标准的认证引擎与开发指南

SmartAccess 开箱即用，内置完整的标准化身份认证层与模块化 SDK：

* **[SmartAccess SDK（`@verifik/access*`）](/verifik-zh/access/sdks/):** 官方提供 [核心 JS/TS（`/access/sdks/core`）](/verifik-zh/access/sdks/core/)、[React（`/access/sdks/react`）](/verifik-zh/access/sdks/react/)、[Next.js（`/access/sdks/nextjs`）](/verifik-zh/access/sdks/nextjs/) 与 [Angular（`/access/sdks/angular`）](/verifik-zh/access/sdks/angular/) 开发包。
* **[控制台配置向导与演练场](/verifik-zh/access/console-setup-and-playground/):** 支持可选 DPO 的 30 秒快速上线向导、一键 `/smart-access-callback` 测试回调、交互式阶跃认证演练场（Step-Up Playground）及增强版登录记录检查器。
* **[OAuth 2.0 / OIDC 提供商与 ES256 JWKS](/verifik-zh/access/oidc-and-jwks/):** 标准发现端点（`/.well-known/openid-configuration`）、轮换的 ES256 公钥集（`/.well-known/jwks.json`）、授权码 + PKCE（`S256`）流程以及支持重用检测的刷新令牌轮换。
* **[通行密钥、魔法链接与 TOTP MFA](/verifik-zh/access/passkeys-magic-links-mfa/):** 涵盖 WebAuthn 通行密钥、魔法链接和 AAL2 TOTP MFA 强制策略的端到端 API。
* **[托管安全门户与自助 API](/verifik-zh/access/security-portal/):** 面向终端用户的 `/account/security` 托管门户，支持自主管理会话、通行密钥与 TOTP MFA。
* **[GA 阶跃认证 API](/verifik-zh/access/step-up-authentication/)** 与 **[阶跃验证方式](/verifik-zh/access/step-up-methods/):** 支持 5 种验证因素（`passkey`、`totp`、`face_liveness`、`human_id`、`kyc`）的操作绑定 AAL2 质询。
* **[统一认证用户、会话与签名 Webhook](/verifik-zh/access/users-sessions-webhooks/):** 按项目隔离的用户目录（支持封禁/解封及 GDPR 擦除）、可配置会话策略以及基于 HMAC-SHA256 签名的 `auth.*` Webhook。

### 2. 灵活配置

SmartAccess 允许企业按自身业务需求定制认证流程。您可以配置生物识别验证的最低活体分数与检索匹配分数，在快速检索或高精度检索选项之间切换，并引导终端用户注册**生物识别认证**，以获得更流畅的登录体验。

### 3. 数据库集成

将现有客户数据库接入 SmartAccess 非常简单。企业可以通过 API 连接自有数据库，或使用 CSV 文件批量上传客户数据。平台还提供内置测试功能，帮助确认 API 连接配置无误。

### 4. 品牌自定义选项

SmartAccess 提供丰富的界面定制能力，确保与您的品牌规范保持一致：

* **徽标与图片上传：** 上传公司徽标及相关配图，打造专属项目界面。
* **配色方案定制：** 调整认证界面的配色，使其契合您的品牌视觉识别。

### 5. 团队管理

SmartAccess 内置简洁高效的团队管理系统，项目所有者可以邀请团队成员并分配角色权限，确保合适的人员拥有恰当的权限来管理与监控认证流程。

### 6. 实时预览

企业在最终发布配置之前，可以实时预览终端用户看到的完整认证流程，确保所有配置和视觉定制均符合预期。

## 价格 {#pricing}

**每月前 50,000 名登录用户免费，适用于所有套餐以及按量付费（Pay-as-you-go）。** 通行密钥（Passkey）和魔法链接登录不按登录次数收费。邮箱、短信和 WhatsApp 验证码从您的额度中支付。当您需要证明登录者是经过验证的真实本人时，可添加 **HumanID**，并选择付费方式：按活跃用户或按次验证。

| 套餐 | 每月免费人数 | 超出 50,000 后每人 | HumanID 按活跃用户 / 月 | HumanID 按次验证 | HumanID 折扣 |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pay-as-you-go** | 50,000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50,000 | `$0.015`（优惠 25%） | `$0.19` | `$0.095` | 优惠 5% |
| **SmartPlus** | 50,000 | `$0.012`（优惠 40%） | `$0.17` | `$0.085` | 优惠 15% |
| **SmartBusiness** | 50,000 | `$0.009`（优惠 55%） | `$0.15` | `$0.075` | 优惠 25% |
| **SmartEnterprise** | 50,000 | `$0.005`（优惠 75%） | `$0.14` | `$0.07` | 优惠 30% |

此外，每个付费套餐的月费都会以额度（credits）的形式返还，可用于 Verifik 的任何产品。套餐费用请参阅 [Plans & Pricing](/plans-and-pricing#smartaccess-pricing)（英文）。

### 如何计算一名用户

* 每名用户在**每个项目、每个自然月（UTC）内只计算一次**，无论登录多少次、使用哪种方式（邮箱、手机、魔法链接或通行密钥）。
* 每月 50,000 名免费用户适用于您的整个账户。超出后，每多一名用户的单价为您套餐的单价，用量页面会显示预估金额。
* 使用 HumanID 登录的用户不计入这 50,000 名，仅按 HumanID 计费。
* 沙盒环境中的登录从不计入。

### HumanID：按活跃用户或按次验证

| 计费模式 | 费用 | 适用场景 |
| --- | --- | --- |
| **按活跃用户**（推荐，默认） | 每人每个自然月只收费一次，当月 HumanID 登录次数不限。Pay-as-you-go 为 `$0.20`，SmartEnterprise 低至 `$0.14`。 | 用户每月使用 HumanID 登录三次或以上 |
| **按次验证** | 每次成功的 HumanID 登录收费一次。Pay-as-you-go 为 `$0.10`，SmartEnterprise 低至 `$0.07`。 | 用户每月使用 HumanID 登录一次或更少 |

一名活跃用户的费用始终恰好等于两次验证的费用。每月登录两次时两种模式费用相同，**从第三次登录起，按活跃用户计费在所有套餐中都更便宜**。

| 每人每月 HumanID 登录次数 | 按活跃用户 | 按次验证 |
| ---: | ---: | ---: |
| 1 | `$0.20` | `$0.10` |
| 2 | `$0.20` | `$0.20` |
| 3 | `$0.20` | `$0.30` |
| 8 | `$0.20` | `$0.80` |

*以上为 Pay-as-you-go 价格。所有套餐的比例相同。*

:::tip 示例
1,000 名用户每人每月使用 HumanID 登录 8 次，在 Pay-as-you-go 下按活跃用户计费为 **$200**，按次验证为 **$800**。在 SmartBusiness 下，同一个月按活跃用户计费为 **$150**。
:::

### 选择计费模式（`humanIdBilling`）

每个项目将所选模式保存在 `loginSettings.humanIdBilling` 中。请在项目设置的 **登录方式（Login Methods）** 步骤中，在 HumanID 方式旁进行设置。

| 值 | 含义 |
| --- | --- |
| `"active_user"` | 默认值。每人每个自然月收费一次。 |
| `"per_check"` | 每次成功的 HumanID 登录收费一次。 |

```json
{
  "loginSettings": {
    "allowDirectHumanIdInput": true,
    "humanIdBilling": "active_user"
  }
}
```

### 计费规则

* 一名活跃用户即一个 HumanID。拥有两个 HumanID 的人按两名活跃用户计算。
* HumanID 登录的费用从项目所属账户的额度中扣除。
* 月份按 UTC 自然月计算。活跃用户在当月首次使用 HumanID 登录时收费，之后只有在以后月份首次使用 HumanID 登录时才会再次收费。
* 同一个月内已通过 HumanID API 作为 HumanID 活跃用户计费的用户，不会被重复收费。
* 沙盒和演示环境中的登录从不收费。
* 只有成功的 HumanID 登录才会收费。验证失败（包括人脸不匹配）从不收费。
* 如果账户额度不足以支付一次 HumanID 登录，请求将返回 `402 insufficient_credits`。在按活跃用户模式下，当月已付费的用户仍可登录。付费套餐的余额最多可低于零 `$2`，Pay-as-you-go 则不可以。通行密钥和魔法链接登录不收费，仍可正常使用。邮箱、短信和 WhatsApp 验证码同样需要额度。

## 快速上手

### 1. 基础配置（Basic Configuration）

<img src="/img/smartaccess/basic-configuration.png" alt="基础配置" />

在 **Basic Configuration**（基础配置）步骤中，您需要为 SmartAccess 项目打下基础，填写决定认证流程运行方式及用户体验的关键信息。可配置项包括：

* **项目名称（Project Name）：** 为项目设定唯一且易于识别的名称，方便您管理多个 SmartAccess 项目。
* **允许的国家/地区（Allowed Countries）：** 指定项目支持的国家或地区，确保认证服务精准覆盖目标用户群，并满足各区域的本地合规要求。
* **联系信息（可选）：** 如需填写数据保护官（DPO）的姓名、邮箱和地址，可展开可折叠的 **Compliance / DPO (Optional)** 区域。新建项目时 DPO 字段为可选项，使您能够在 30 秒内完成第 0 步配置，后续随时补充合规信息。
* **隐私政策与服务条款 URL：** 灵活关联您现有的隐私政策和服务条款页面，确保用户充分知悉数据使用方式与服务条款。这些链接可随时更新，轻松应对法规或公司政策的变更。

完成初始设置后，即可为后续所有步骤奠定扎实基础，确保配置符合业务目标与监管要求。

### 2. 配置登录方式（Configure Login Methods）

<img src="/img/smartaccess/login-methods.png" alt="配置登录方式" />

在 **Login Methods**（登录方式）步骤中，您可以定义用户的身份认证方式。SmartAccess 提供多种可深度定制的登录选项，满足不同业务场景需求：

* **电子邮件验证：** 启用或停用邮件 OTP 认证，并按语言自定义 OTP 邮件模板（文案、配色或自定义 HTML），全面贴合品牌风格。
* **手机号验证：** 支持通过短信（SMS）和 WhatsApp 发送手机验证码。您可以根据用户群体选择 SMS、WhatsApp 或两者兼顾，并在项目启用时支持 WhatsApp 到 SMS 的自动回退。
* **零知识 HumanID / HumanAuthn：** 直接在统一的登录方式网格中启用 **HumanAuthn（Zero-Knowledge HumanID）**（`loginSettings.allowDirectHumanIdInput`）或关联 HumanAuthn 项目，通过 1:1 加密人脸验证完成用户认证，无需集中存储生物特征模板（支持 `cloud`、`ipfs` 或零存储 `none` 二维码/证明模式）。HumanID 登录要求项目已关联有效的 HumanID 来源。
* **HumanID 计费：** 启用 HumanID 后，可选择 **按活跃用户**（推荐，默认选中）或 **按次验证**。所选模式保存在 `loginSettings.humanIdBilling` 中。两种模式的对比请参阅[价格](#pricing)。
* **生物识别阶跃验证（Biometric Step-Up）：** 启用 `requireBiometricStepUp` 后，用户在完成邮箱或手机 OTP 验证后，还需通过一次实时人脸活体检测，才能解锁完整会话。
* **关联 SmartEnroll KYC/KYB 项目：** 直接针对已完成的 SmartEnroll 身份核验或企业入驻注册记录解析用户身份。

#### 生物识别认证

<img src="/img/smartaccess/biometric-authentication.png" alt="生物识别认证" />

* **生物识别认证：** 平台的生物识别能力允许用户通过人脸识别登录，您可对该过程进行精细化控制：
  * **活体分数（Liveness Score）：** 自定义活体检测阈值，控制对生物特征采集来自真实活体（而非静态照片或翻拍视频）的严格程度。
  * **检索分数（Search Score）：** 设置 1:N 人脸检索匹配的精度要求。阈值越高安全性越强、匹配标准越严苛。为兼顾安全性与体验，推荐将检索分数设为 85%。

<img src="/img/smartaccess/biometric-scores.png" alt="生物识别分数配置" />

SmartAccess 还提供 **Recommend Face Registration**（推荐人脸注册）选项，在未完成生物特征注册的用户每次访问项目时给予提示，持续引导用户启用更安全的认证方式。

### 3. 连接您的数据库（Connect to Your Database）

<img src="/img/smartaccess/connect-database.png" alt="连接您的数据库" />

**Connect Database**（连接数据库）步骤用于将 SmartAccess 与您现有的用户数据系统打通。该步骤具备高度灵活性，支持多种数据源对接方式：

* **API 集成：** 通过 API 将客户数据库与 SmartAccess 关联。只需填写 API URL 并指定待查询的数据字段（例如邮箱、手机号），即可使用 SmartAccess 内置测试工具验证连接。测试功能高度可配置，支持模拟多种查询请求，确保上线前联调无误。
* **CSV 上传：** 若希望快速迁移旧系统或暂未提供 API，SmartAccess 也支持通过 CSV 文件批量上传客户数据。上传后系统将自动解析并导入 CSV 数据，立即可用于身份认证查询。

<img src="/img/smartaccess/csv-template.png" alt="下载 CSV 模板" />

**下载/上传模板：** 下载模板后，按规范填写 CSV 文件字段，随后上传并进行最终编辑确认。

<img src="/img/smartaccess/csv-upload.png" alt="CSV 上传流程" />

<img src="/img/smartaccess/csv-data.png" alt="CSV 数据处理" />

* **Webhook 配置：** 配置 Webhook，实现 SmartAccess 与您后端系统之间的实时事件通信。您可按需订阅特定事件（例如登录成功、认证失败等），并将其接入告警系统以快速响应关键安全事件。

<img src="/img/smartaccess/webhook-configuration.png" alt="Webhook 配置" />

* **重定向 URL 与一键测试回调：** 设置认证完成后引导用户返回应用的重定向 URL（及 OAuth 重定向 URI）。如需快速测试，点击 **Use Verifik Test Callback** 即可一键填入 `${origin}/smart-access-callback`（例如 `https://verifik.app/smart-access-callback`）。

<img src="/img/smartaccess/redirect-url.png" alt="重定向 URL 配置" />

### 4. 自定义界面（Customize the Interface）

在 **Customize**（自定义）步骤中，您可以精细调整 SmartAccess 项目的视觉外观，使其与您的品牌形象无缝融合：

* **徽标上传：** 上传公司徽标，展示在所有面向用户的认证页面中，强化品牌辨识度。SmartAccess 兼容多种常见图片格式。

<img src="/img/smartaccess/logo-upload.png" alt="徽标上传" />

* **配图自定义：** 除徽标外，您还可以上传补充配图以提升认证页面美感，用于展示品牌背景信息、产品亮点或优化交互体验。

<img src="/img/smartaccess/image-customization.png" alt="配图自定义" />

* **配色方案与视觉预设：** 自定义项目的配色细节（徽标、封面图、背景、按钮、标题及正文的自定义 HEX 色值），并可从 6 套托管视觉布局预设（`a`–`f`）中进行选择。

<img src="/img/smartaccess/color-scheme.png" alt="配色方案自定义" />

完成此步骤后，您的认证流程不仅安全高效，还能呈现出专业、统一的品牌视觉风格。

### 5. 团队管理（Team Management）

在 **Team Management**（团队管理）步骤中，SmartAccess 提供直观的成员权限管理界面，确保团队协作与权限划分清晰有序：

* **邀请团队成员：** 轻松邀请成员加入项目，并为其分配具体角色（如 Admin、Viewer 或 Editor），每个角色拥有严格界定的功能权限。
* **管理角色：** 提供精细化的角色权限控制。例如，仅需监控指标的成员可授予只读权限，而负责配置与集成的成员则可授予完整管理权限。
* **项目所有权：** 明确项目所有者，其拥有最高控制权，可执行增删团队成员、修改核心项目设置等关键操作。

<img src="/img/smartaccess/team-management.png" alt="团队管理" />

此步骤能够助力团队高效协作，同时牢牢守住敏感项目配置的访问边界。

### 6. 预览并发布（Finalize and Publish）

在 **Finalize and Publish**（完成并发布）步骤中，您可以核验所有配置与视觉定制，并通过最终预览以终端用户视角体验完整流程：

* **项目预览：** 正式发布前完整走查认证流程，及时发现并微调需要优化的细节。
* **发布上线：** 确认无误后点击 "Publish"（发布）按钮即可立即生效，SmartAccess 会即刻部署配置并向用户开放认证服务。如有需要，您也可以随时取消发布以进行后续调整。

这最后一步充分体现了 SmartAccess 的易用性与灵活性，让您能够充满信心地快速上线全功能、安全且符合品牌调性的身份认证方案。
