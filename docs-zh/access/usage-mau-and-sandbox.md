---
id: usage-mau-and-sandbox
title: MAU 计量与沙盒模式
description: 统计去重后的月活跃用户数（MAU）、生物识别/阶跃认证附加用量，以及沙盒模式在 api.verifik.co 上的工作方式
slug: /access/usage-mau-and-sandbox
---

# MAU 计量与沙盒模式

SmartAccess 采用可扩展的去重<strong>月活跃用户（MAU）</strong>计量引擎统计用量，按每个 UTC 自然月（`YYYY-MM`）内的 `AuthUser._id` 唯一键计算。第 2 节说明了沙盒模式在 `https://api.verifik.co` 上的具体行为与边界。

---

## 1. 去重 MAU 计量

- **绝不重复计费：** 在同一个计费月份内，无论终端用户通过邮件 OTP、手机 OTP、魔法链接、FIDO2 通行密钥、OIDC、人脸活体检测还是零知识 HumanID 登录，都仅按 **1 个独立 MAU**（`AuthActiveUserPeriod`）计算。
- **回访 MAU 追踪：** SmartAccess 在统计总独立 MAU 的同时，还会单独统计**回访 MAU**（在账号创建后的其他 UTC 日历日再次登录的用户）。
- **生物识别与阶跃附加用量计数器：** 人脸活体 / HumanID 登录以及 GA 阶跃认证证明均透明地计量在 `live.biometricAddOnUses` 与 `live.stepUpCompleted` 中。

### 查询用量摘要

```http
GET https://api.verifik.co/v3/auth/usage?project=YOUR_PROJECT_ID&period=2026-11
Authorization: Bearer <OPERATOR_JWT>
```

**响应：**

```json
{
  "data": {
    "period": "2026-11",
    "projectId": "YOUR_PROJECT_ID",
    "sandboxMode": false,
    "plan": {
      "name": "SmartAccess Free Tier (50k MAU)",
      "code": "smart_access_mau_free",
      "billingModel": "mau",
      "mauIncluded": 50000,
      "mauOveragePrice": 0.015,
      "biometricStepUpPrice": 0.07
    },
    "live": {
      "totalLogins": 42,
      "uniqueMau": 18,
      "returningMau": 11,
      "stepUpCompleted": 5,
      "biometricAddOnUses": 2,
      "overageMau": 0,
      "mauUtilizationPct": 0.04,
      "estimatedOverageUsd": 0.14
    },
    "humanId": {
      "activeUsers": 3,
      "checks": 0,
      "amount": 0.6
    },
    "sandbox": {
      "totalLogins": 14,
      "stepUpCompleted": 3,
      "biometricAddOnUses": 0
    }
  }
}
```

`humanId` 表示该周期内 SmartAccess 登录产生的 HumanID 费用：`activeUsers` 为按活跃用户计费的人数，`checks` 为按次计费的验证次数，`amount` 为额度金额。没有产生费用时三者均为 `0`。

---

## 2. 沙盒模式（Sandbox mode）

### SmartAccess 登录与演示项目（`project.demoMode`）

在 `https://api.verifik.co` 上，SmartAccess 登录与阶跃认证证明始终发送真实的验证码和链接，并计入正式环境 MAU。公共 API 上不提供 SmartAccess 沙盒切换开关（`POST /v3/auth/usage/sandbox-mode` 会返回 `403 sandbox_mode_not_available_in_production`）。因此，上方用量响应中的 `sandbox.*` 计数器将始终保持为 `0`。

> **演示项目与 `sandbox: true` 阶跃认证证明：** 在生产环境中开启了 `project.demoMode: true` 的演示项目会在阶跃认证质询、证明 JWT、`verify` 响应及 `auth.step_up_completed` Webhook 负载中输出 **`sandbox: true`**，并**跳过实时人脸比对与 KYC 时效性检查**。生产环境后端必须强制检查 **`sandbox !== true`**（使用 `@verifik/access` 与 `@verifik/access-nextjs` 中默认失败关闭的 `allowSandbox: false`），以确保演示/沙盒证明绝不会被用于真实生产操作。

### 身份核验 API（Verification APIs）

若需在不消耗额度的情况下测试身份核验 API，请在 `https://api.verifik.co` 上将您的账号切换至**沙盒模式**。沙盒模式与正式环境共用同一主机域名，不存在独立域名。

- 沙盒模式对应账号设置（`/v2/client-settings`）中的 `sandboxMode` 开关。仅账号所有者或拥有 API 密钥管理权限的团队成员可以修改此配置。您现有的令牌将在下一次请求时立即遵循最新开关状态。
- 开启期间，支持沙盒的端点将返回合成测试数据而不会查询官方数据源，且**不会扣除账户额度**。OCR Scan Studio、Scan Pro 与 Scan Agent 除外，这些服务仍按正常标准计费。
- 测试证件号码：`10000001` 至 `10000010` 返回固定的合成人员数据（例如在哥伦比亚身份证端点上，`10000001` 对应 `MARIA ELENA LOPEZ GARCIA`）。`90040401` 返回 `404 Record not found.`，`90050001` 返回 `500 Server error.`。部分端点在其文档页面上还列有专属测试值。
- 正式上线前请务必关闭沙盒模式。正式环境请求将查询官方数据源并按规则计费。
