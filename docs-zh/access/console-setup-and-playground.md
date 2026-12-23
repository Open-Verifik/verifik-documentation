---
id: console-setup-and-playground
title: 控制台配置向导与演练场
description: 在 30 秒内完成 SmartAccess 项目上线，体验可选 DPO 字段、统一 HumanID 开关、一键测试回调、交互式阶跃认证演练场与增强版登录记录检查器
slug: /access/console-setup-and-playground
---

# 控制台配置向导与演练场

[Verifik SmartAccess 控制台](https://ai.verifik.co/smart-access/projects)全面简化了初始化配置、交互式阶跃认证测试以及认证审计排查流程，让开发者在 30 秒内即可从零进入实时联调阶段。

---

## 1. 30 秒快速配置向导

### 第 0 步 — 快速基础配置（可选 DPO）

新建 SmartAccess 项目仅需填写**项目名称**与**允许的国家/地区**：

- **可折叠的合规 / DPO（可选）：** 数据保护官（`dataProtection.name`、`email`、`address`）字段位于可折叠的 `<details>` 区域（**Compliance / DPO (Optional)**）内，不会在第 0 步因必填校验而阻塞创建。
- **草稿与编辑状态保留：** 新建项目时该区域默认折叠；编辑已保存 DPO 信息的现有项目时则会自动展开。

### 第 1 步 — 统一登录方式网格

在设置 MFA 策略之前，您可以在同一张第一阶段网格中自由组合启用各种登录方式：

- **手机 OTP**（`SMS` / `WhatsApp`）
- **邮件 OTP**
- **魔法链接（Magic Links）**
- **通行密钥（FIDO2 / WebAuthn）**
- **HumanID 登录**（`loginSettings.humanId`）：人脸与活体检测方式。它需要一个签发 HumanID 的项目。请参阅[选择 HumanID 的来源](#human-id-source)。

### HumanID 登录：选择 HumanID 的来源 {#human-id-source}

HumanID 登录是 SmartAccess 的人脸与活体检测方式。用户在注册时获得 HumanID，因此您的 SmartAccess 项目需要指定由哪个项目为用户注册。

1. 在登录方式中开启 **HumanID 登录**。
2. 在 **HumanID 的来源** 中，选择为您的用户注册的 SmartEnroll 项目。只有该项目的 HumanID 可以登录。
3. 如果您还没有 SmartEnroll 项目，请选择 **创建 SmartEnroll 项目**。它会在新标签页中打开。创建后返回并选择 **刷新列表**。

该 SmartEnroll 项目必须面向个人而非企业，并且必须：

- 已发布。
- 已开启 HumanID。
- 在注册时要求填写邮箱或手机号，并通过邮件、短信或 WhatsApp 发送验证码。没有验证码就无法证明联系方式归本人所有，因此不能用来决定谁可以登录。
- 未处于演示模式。演示模式接受固定的测试验证码，因此不能用来决定谁可以登录。

在所选项目满足以上所有条件之前，设置无法继续。

:::caution
关联 SmartEnroll 项目后，该项目新签发的 HumanID 只能通过 Verifik 登录打开。如果您通过 API 自行打开该项目的 HumanID，请不要在此关联。
:::

#### 通过 API 设置

在 SmartAccess 项目流程中保存该开关和关联：

```json
{
  "loginSettings": {
    "humanId": true,
    "humanIdBilling": "active_user"
  },
  "security": {
    "linkedProjects": [
      { "project": "YOUR_SMARTENROLL_PROJECT_ID", "flowType": "onboarding", "target": "personal" }
    ]
  }
}
```

| `loginSettings.humanId` | 含义 |
| --- | --- |
| `true` | HumanID 登录已开启。没有可用来源时，流程无法处于启用状态。 |
| `false` | 即使已关联来源，HumanID 登录也处于关闭状态。 |
| 未设置 | 已关联的 SmartEnroll 项目不算作来源。只有关联了 HumanAuthn 项目时，才能使用 HumanID 登录。 |

- **HumanAuthn** 项目也可以作为来源（`flowType: "humanAuthn"`）。它必须处于启用状态、属于同一账户、拥有验证者密钥，并且未处于演示模式。
- 在开启 HumanID 登录的情况下关联 SmartEnroll 项目时，该项目会自动获得验证者密钥。该密钥不会显示。
- 保存时如果不包含 `security.linkedProjects`，已存储的关联会保留。
- `loginSettings.allowDirectHumanIdInput` 是单独的设置。它决定用户能否以二维码图片或文本形式出示 HumanID，而不提供邮箱或手机号。

保存流程时可能返回：

- **HTTP `400` (`human_id_source_required`)**: 流程处于启用状态且已开启 HumanID 登录，但没有关联可用来源。
- **HTTP `400` (`human_id_source_contact_not_verified`)**: 关联的 SmartEnroll 项目在注册时没有向邮箱或手机号发送验证码。
- **HTTP `400` (`human_id_source_demo_mode`)**: 关联的项目处于演示模式。请在该项目中关闭演示模式。

---

## 2. 一键使用 Verifik 测试回调

在配置向导（第 2 步）以及 **项目详情 → Integrations / OIDC** 中，**Redirect URL**（`integrations.redirectUrl`）和 **OAuth Redirect URIs**（`projectFlow.oauth.redirectUris`）旁均提供 **Use Verifik Test Callback** 按钮：

- 点击后会自动将 `${origin}/smart-access-callback`（例如 `https://verifik.app/smart-access-callback`）填入登录后重定向 URL，若 `oauth.redirectUris` 尚未包含该地址则自动追加，并立即展示内联状态反馈。
- 打开该托管回调路由后，页面会解析返回的 OIDC `code`/`state` 或登录令牌；当携带 `?step_up_proof=...&challenge_id=...` 返回时，还会渲染专用的 **Step-Up Proof Received** 卡片，提供一键复制按钮及解码后的 JWT 声明详情。

---

## 3. 交互式阶跃认证演练场（Interactive Step-Up Playground）

进入 **项目详情 → Security**，无需编写后端样板代码即可端到端测试 [阶跃认证（Step-Up Authentication）](/verifik-zh/access/step-up-authentication/)：

1. **选择主体与操作：** 选取现有 `AuthUser`（或输入 `email` / `authUserId`），选择预设 `actionType`（`wire_transfer`、`change_email`、`delete_account`、`export_keys` 或自定义），并编辑 `actionMetadata` JSON。
2. **选择允许的验证方式：** 自由勾选全部 5 种受支持验证因素的任意组合（`totp`、`passkey`、`face_liveness`、`human_id`、`kyc`）。
3. **授权测试回调并发起：** 调用 `POST /v3/auth/step-up`，展示 `challengeId`、`actionHash` 与过期时间，并提供指向 `https://access.verifik.co/step-up/:challengeId?returnUrl=...` 的跳转与复制链接。
4. **校验凭证令牌：** 将从 `/smart-access-callback` 返回的 `verifik.step_up+jwt` 粘贴至 **Verify Proof Token** 面板，调用 `POST /v3/auth/step-up/verify` 并查看校验状态、`verifiedMethod`、`amr`、`actionHash` 匹配结果以及解码声明。

---

## 4. 增强版登录记录检查器（Login Records Inspector）

在 **项目详情 → Records** 中，每一条 `AppLogin` 事件都会展示在响应式语义化表格中（窄屏下自动折叠为堆叠卡片），并配备原生 `<dialog>` 详情检查器弹窗，完整呈现：

- **IP 地址与地理位置**
- **设备摘要、User-Agent 与指纹哈希**
- **机器人与风险评分徽章**（含 `accessControlLog` 中的触发风控策略与攻击模式状态）
- **认证方式、`AMR` 与 `ACR` 等级**（`aal1` / `aal2`）
- **失败原因**（针对被拦截或被拒绝的登录尝试）

---

## 相关指南

- [Access API 概述](/verifik-zh/access/)
- [SmartAccess SDK（`@verifik/access*`）](/verifik-zh/access/sdks/)
- [GA 阶跃认证 API](/verifik-zh/access/step-up-authentication/)
- [托管安全门户](/verifik-zh/access/security-portal/)
