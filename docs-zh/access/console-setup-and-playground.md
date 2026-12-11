---
id: console-setup-and-playground
title: 控制台配置向导与演练场
description: 在 30 秒内完成 SmartAccess 项目上线，体验可选 DPO 字段、统一 HumanAuthn 开关、一键测试回调、交互式阶跃认证演练场与增强版登录记录检查器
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

在调整活体检测阈值（`livenessMinScore`、`compareMinScore`）与 MFA 策略之前，您可以在同一张第一阶段网格中自由组合启用各类认证因素：

- **手机 OTP**（`SMS` / `WhatsApp`）
- **邮件 OTP**
- **魔法链接（Magic Links）**
- **通行密钥（FIDO2 / WebAuthn）**
- **生物识别活体检测**
- **HumanAuthn（零知识 HumanID）**（`loginSettings.allowDirectHumanIdInput`）—— 直接集成于主登录方式网格与实时登录预览中。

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
