---
id: bot-protection-and-attack-mode
title: 机器人与欺诈防护及攻击模式
description: 配置 SmartAccess 6 项策略机器人/欺诈防护盾、持久化设备黑名单与一键攻击模式
slug: /access/bot-protection-and-attack-mode
---

# 机器人与欺诈防护及攻击模式

SmartAccess 第 2 阶段内置可配置的 **6 项策略认证风险防护盾（6-Policy Auth Risk Shield）**、持久化**设备指纹与黑名单**以及**一键攻击模式（One-Click Attack Mode）**，全面保护登录、OTP 与魔法链接端点免受自动化滥用与账号接管攻击。

---

## 1. 6 项安全策略

每项策略均可独立设置为 `"off"`（关闭）、`"log"`（仅记录）、`"challenge"`（质询）、`"verify"`（阶跃验证）或 `"block"`（拦截）：

| 策略 | 配置键 | 默认触发条件 |
| --- | --- | --- |
| **机器人检测** | `policies.botDetection` | 归一化自动化评分 `>= 0.8`（基于无头浏览器/WebDriver/软件光栅器/UA/遥测信号） |
| **凭据填充（撞库）** | `policies.credentialStuffing` | `15` 分钟内同一 IP 或设备尝试登录 `>= 10` 个不同账号 |
| **防暴力破解锁定** | `policies.bruteForce` | 连续失败 `>= 5` 次 → 渐进式锁定（`15m → 1h → 24h`）并触发 `auth.account_locked` 签名 Webhook |
| **一次性邮箱拦截** | `policies.disposableEmail` | 拦截临时/一次性邮箱域名（例如 `mailinator.com`、`yopmail.com`、`10minutemail.com`） |
| **高风险网络检测** | `policies.riskyNetwork` | 识别 Tor 出口节点、VPN、代理服务器与云数据中心 ASN |
| **不可能旅行（异地异常）** | `policies.impossibleTravel` | 当登录位置距离用户上次已知设备位置 `> 500 km` 且推算移动速度 `> 1,000 km/h` 时发出标记 |

---

## 2. 一键攻击模式（One-Click Attack Mode）

当遭遇正在发生的撞库或 OTP 短信轰炸事件时，可一键开启持续 **`1h`**、**`6h`** 或 **`24h`** 的攻击模式（到期自动关闭）：

- 强制要求使用 **通行密钥 / 生物识别 / HumanID** 登录（拒绝 OTP 与魔法链接请求并返回 `403:attack_mode_active`）
- 暂停新用户注册（`pauseNewSignups: true`）
- 拦截高风险网络（`blockRiskyNetworks: true`）

```http
POST https://api.verifik.co/v3/auth/protection/:projectFlowId/attack-mode
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "enabled": true,
  "durationHours": 6
}
```

---

## 3. 管理员防护与设备黑名单 API

| 端点 | 方法 | 说明 |
| --- | --- | --- |
| `/v3/auth/protection/:projectFlowId` | `GET` | 获取当前 6 项策略配置、攻击模式状态与 24 小时统计数据 |
| `/v3/auth/protection/:projectFlowId` | `PUT` | 更新 6 项策略的任意子集或阈值 |
| `/v3/auth/protection/:projectFlowId/attack-mode` | `POST` | 开启（`durationHours: 1 \| 6 \| 24`）或关闭攻击模式 |
| `/v3/auth/protection/:projectFlowId/devices` | `GET` | 列出已追踪的 `AuthDevice` 设备指纹（支持 `?status=blocked`、`?duplicatedOnly=true`） |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/block` | `POST` | 封禁设备指纹（后续尝试将返回 `403:device_blocked`） |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/unblock` | `POST` | 将已封禁设备恢复为 `trusted` 状态 |
| `/v3/auth/protection/:projectFlowId/events` | `GET` | 分页查询 `AuthRiskEvent` 风险审计日志（支持 `?decision=block\|challenge\|verify\|log`） |

每当检测到用户的全新设备时，系统都会发送签名的 **`auth.new_device`** Webhook；当多个账号共享同一设备指纹时，系统还会自动标记 `duplicatedDevice: true`。
