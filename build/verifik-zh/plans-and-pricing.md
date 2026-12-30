# 套餐与价格

> Verifik 的统一全球订阅套餐（Pay-as-you-go、SmartBasic、SmartPlus、SmartBusiness、SmartEnterprise），涵盖 SmartCheck、SmartEnroll + HumanID、SmartAccess、SmartFleet、SmartScan 和证件活体检测。
> Canonical docs: https://docs.verifik.co/verifik-zh/plans-and-pricing/

Verifik 采用**统一全球订阅**模式：一个工作区套餐即可在**所有 Verifik 产品**中享受分级的单次调用折扣，无需为 SmartCheck、SmartEnroll、SmartAccess 和 SmartFleet 分别订购套餐。

---

## 统一全球订阅等级

| 套餐 | 月付 | 年付 *（免 2 个月）* | 包含的产品 | 适合对象 |
| --- | ---: | ---: | --- | --- |
| **按量付费** | **$0 / 月** | — | 所有 API 按标准价格计费（最低充值额度：`$10`） | 原型开发、低用量团队和测试 |
| **SmartBasic** | **$129 / 月** | **$1,290 / 年** | SmartCheck、SmartEnroll + HumanID、SmartAccess、SmartFleet、SmartScan、证件活体检测 | 成长中的应用和初期 KYC/KYB |
| **SmartPlus** | **$299 / 月** | **$2,990 / 年** | 所有产品，更大的单次调用折扣和优先支持 | 正在扩张的金融科技、出行和交易市场平台 |
| **SmartBusiness** | **$649 / 月** | **$6,490 / 年** | 所有产品，大用量单价折扣和专属客户支持 | 高吞吐量的企业验证团队 |
| **SmartEnterprise** | **$1,300 / 月** | **$13,000 / 年** | 最大的单次调用折扣（例如证件活体检测每份证件 `$0.04`）、定制 SLA 和企业级合规 | 受监管的金融机构和全球车队 |

> **INFO: 一个套餐覆盖整个平台**
升级统一订阅后，以下产品的单次调用价格会自动降低：
- **SmartCheck**：51 个国家的 240 多个有文档的身份、企业（KYB）、车辆/交通和背景调查端点
- **SmartEnroll + HumanID**：托管或自托管的 KYC/KYB 注册，配有统一的零知识 HumanID 凭证
- **SmartAccess**：无密码认证、通行密钥、魔法链接、MFA 和 OIDC 会话。**所有套餐每月前 50,000 人免费**（[SmartAccess 价格](#smartaccess-pricing)）
- **SmartFleet**：持续监控车辆和驾驶员的规则与提醒
- **SmartScan（Scan Agent 和 Scan Prompt）**：AI 证件 OCR 和验证历史
- **证件活体检测**：4 项检测防止证件造假（从 Pay-as-you-go 的 `$0.24` 到 SmartEnterprise 的每份证件 `$0.04`；可选的 AI 取证报告额外费用为 `$0`）

---

## 单价示例：证件活体检测

| 套餐 | 每份证件价格 | 1 项检测 | 2 项检测 | 3 项检测 | 全部 4 项检测 |
| --- | ---: | ---: | ---: | ---: | ---: |
| **按量付费** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

SmartCheck 的官方登记数据查询每次调用 **$0.05** 起（标准价格中位数为 **$0.30**）。部分专业第三方登记机构在所有等级中保持固定价格；运行批量任务之前，请务必查看您工作区中每个端点的实时价格。

---

## SmartAccess 价格 {#smartaccess-pricing}

**每月前 50,000 名登录的人在所有套餐中均免费，包括 Pay-as-you-go。** 通行密钥和魔法链接登录不收取单次登录费用。邮箱、短信和 WhatsApp 验证码从您的额度中支付。如果需要证明登录的是经过验证的真人，可以添加 **HumanID**，并按活跃用户或按次付费。

| 套餐 | 每月免费人数 | 超过 50,000 人后每人 | HumanID 每活跃用户 / 月 | HumanID 每次检查 | HumanID 折扣 |
| --- | ---: | ---: | ---: | ---: | ---: |
| **按量付费** | 50,000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50,000 | `$0.015`（优惠 25%） | `$0.19` | `$0.095` | 优惠 5% |
| **SmartPlus** | 50,000 | `$0.012`（优惠 40%） | `$0.17` | `$0.085` | 优惠 15% |
| **SmartBusiness** | 50,000 | `$0.009`（优惠 55%） | `$0.15` | `$0.075` | 优惠 25% |
| **SmartEnterprise** | 50,000 | `$0.005`（优惠 75%） | `$0.14` | `$0.07` | 优惠 30% |

- **按活跃用户（推荐）：** 每人每个自然月收费一次，当月 HumanID 登录次数不限。
- **按次检查：** 每次成功的 HumanID 登录收费一次。

一个活跃用户的价格始终等于两次检查，因此**在所有套餐中，从当月第三次登录起按活跃用户付费更便宜**。

> **TIP: 示例**
1,000 人每人每月使用 HumanID 登录 8 次，在 Pay-as-you-go 中按活跃用户为 **$200**，按次检查为 **$800**。在 SmartBusiness 中，同样的月份按活跃用户为 **$150**。

每个付费套餐的月费也会以额度形式返还，可用于任何 Verifik 产品。关于如何计算人数、项目设置 `humanIdBilling` 和计费规则，请参阅 [SmartAccess 价格详情](/verifik-zh/smartaccess#pricing)。

---

## 查看当前套餐和端点实时价格

### 通过 REST API
- **列出统一订阅套餐**：`GET https://api.verifik.co/v2/subscription-plans`
- **查看当前套餐**：`GET https://api.verifik.co/v2/client-subscription-plans/current`
- **查看受支持 API 的单次调用费用**：传入 `?includeCost=true`，即可在响应元数据中获得实际扣除的额度。

### 通过 Verifik MCP（免费查询）
连接到 `https://mcp.verifik.co/mcp` 的 AI 智能体可以以 **$0** 查看您的准确等级和端点价格：
- `verifik_account_status`：返回当前订阅等级、额度余额和沙盒模式。
- `verifik_list_subscription_plans` / `verifik_get_my_subscription`：列出统一等级和您当前订阅的折扣。
- `verifik_get_feature`：返回目录中任意端点在您当前等级下的准确额度价格。

---

## 计费规则与费用控制

- **沙盒模式（`$0.00`）**：当您的账户或令牌处于沙盒模式时，测试集成不会扣除额度。
- **未执行的检查不收费**：预校验被拒绝（`400`、`409`、`413`、`422`）和上游不可用（`503`）时会自动退还额度。完整条款请参阅[计费政策](/verifik-zh/legal/billing-policy)。
- **成本中心与子团队预算**：在 [Smart-Agent 成本中心](https://ai.verifik.co/settings/cost-centers)中按部门或集成限制支出。
- **实时价格页面**：在 [verifik.co/en/pricing](https://verifik.co/en/pricing/) 查看当前商业价格。

## 相关资源

- [计费政策](/verifik-zh/legal/billing-policy)：额度、动态查询和退款的详细规则
- [证件活体检测价格与可靠性](/verifik-zh/resources/document-liveness/capture-pricing-and-reliability)
- [AI 与 MCP 设置](/verifik-zh/ai/mcp)：供 AI 智能体免费查询账户和价格
