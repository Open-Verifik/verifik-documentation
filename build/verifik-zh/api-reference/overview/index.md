# Verifik API 参考概览

> Verifik REST API 完整概览 — SmartEnroll 与 SmartAccess 托管流程、240+ 独立核验接口、SmartBatch、SmartReports 以及管理与隐私 API。
> Canonical docs: https://docs.verifik.co/verifik-zh/api-reference/overview/

> **INFO: AI 与自动发现**
完整文档索引位于 [`/llms.txt`](https://docs.verifik.co/llms.txt)。您也可以直接通过 [Verifik MCP](/verifik-zh/ai/mcp)（`https://mcp.verifik.co/mcp`）接入编码智能体，在调用任何付费接口前先安全获取参数结构和积分成本。

Verifik REST API 支持**四种集成方式**：**托管流程**提供开箱即用的 KYC 与登录界面；**独立 API** 通过单次服务端请求直接核验证件、人脸、个人、企业、车辆或制裁名单；**SmartBatch 与 SmartReports** 将多个核验步骤串联为异步队列或带评分的 PDF 报告；**管理 API** 用于通过代码配置项目、Webhook、成本中心、积分与 GDPR 数据擦除。

四种方式共用同一套 Bearer 令牌认证（`Authorization: Bearer

    }
      title="独立 API"
      description="直接调用 240+ 国家官方数据源，以及证件防伪（Document Liveness）、iBeta 2 级人脸活体和 SmartScan OCR。"
      link="#standalone-apis"
      cta="查看独立 API"
    />

    }
      title="SmartBatch 与 SmartReports"
      description="串联目录步骤，通过 async.verifik.co 异步排队并生成带评分的 HTML/PDF 报告。"
      link="#orchestration-and-dossiers"
      cta="查看批量与报告"
    />

    }
      title="管理、计费与隐私"
      description="以编程方式管理项目、流程、Webhook、成本中心、用量积分以及数据保留与删除。"
      link="#management-billing-and-privacy"
      cta="查看管理 API"
    />

---

## 基础 URL、认证与响应结构

| 入口 | 基础 URL | 认证请求头 | 用途 |
| :--- | :--- | :--- | :--- |
| **主 REST API** | `https://api.verifik.co` | `Authorization: Bearer ` | 托管流程、国家查询、生物识别、OCR、管理、积分与用量 |
| **异步队列网关** | `https://async.verifik.co` | `Authorization: Bearer ` | 在任意目录路径附加 `type=queue`，立即返回 HTTP `202` |
| **Smart-Agent / 报告代理** | `https://ai.verifik.co` | `Authorization: Bearer ` | 使用客户 JWT 访问 `/v2/smart-reports/*` 与 `/v2/smart-batches/*` |
| **MCP 目录服务** | `https://mcp.verifik.co/mcp` | `Authorization: Bearer ` | 账户级接口发现（`verifik_list_catalog`、`verifik_get_feature`） |

可选成本归集请求头：`x-cost-center: `（[成本中心](/verifik-zh/resources/cost-centers)）。

```json
{
  "id": "REQ_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "December 9, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

| 状态码 | 含义 | 常见原因 |
| :--- | :--- | :--- |
| `200` | 成功 | 同步核验完成或成功返回资源 |
| `202` | 已受理 | 请求已入队（`type=queue`）或异步批处理/报告已启动 |
| `401` | 未授权 | Bearer 令牌缺失、已过期或无效 |
| `403` | 禁止访问 | 缺少功能权限、策略限制或 OTP 不匹配 |
| `404` | 未找到 | 官方数据源无记录或资源 ID 不存在 |
| `409` | 冲突 | 缺少必填参数、邮箱/手机重复注册或同步行数超限 |
| `429` | 请求过多 | 触发速率限制或 OTP 重发冷却（查看 `Retry-After`） |
| `504` | 网关超时 | 上游政府或外部数据源响应超时 |

---

## 托管流程（SmartEnroll 与 SmartAccess） {#hosted-flows}

1. **创建注册** — 调用 `POST /v2/app-registrations`，传入 `project`、`projectFlow` 与联系方式（`email` 或 `phone` + `countryCode`）。
2. **展示界面** — 引导用户跳转 `data.link`（有效期 120 分钟），或使用 [SmartEnroll Self-Hosted](/verifik-zh/smart-enroll-self-hosted) 接口自建前端。
3. **安全恢复流程** — 若未完成，请调用 `POST /v2/app-registrations/{id}/resend-link` 获取 30 分钟续传链接，避免重复创建触发 `409`。
4. **获取结果** — 接收 [Webhooks](/verifik-zh/resources/webhooks) 或查询 `GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation`。

| 接口 | 方法 | 说明 |
| :--- | :--- | :--- |
| [`/v2/app-registrations`](/verifik-zh/resources/app-registrations/create-an-app-registration) | `POST` | 创建注册记录并生成 SmartEnroll 托管链接 |
| [`/v2/app-registrations/{id}`](/verifik-zh/resources/app-registrations/retrieve-an-app-registration) | `GET` | 查询状态与评分（`compareFaceVerification`、`documentValidation`） |
| [`/v2/app-registrations`](/verifik-zh/resources/app-registrations/list-all-app-registrations) | `GET` | 列出并筛选注册记录 |
| [`/v2/app-registrations/{id}/resend-link`](/verifik-zh/resources/app-registrations/resend-an-app-registration-link) | `POST` | 为未完成注册重新签发 30 分钟继续链接 |
| [`/v2/app-registrations/{id}/sync`](/verifik-zh/resources/app-registrations/sync-app-registration-status) | `PUT` | 同步注册状态 |
| [`/v3/auth/step-up`](/verifik-zh/access/step-up-authentication) | `POST` | 发起绑定具体操作的高强度 AAL2 挑战（Passkey/TOTP） |

---

## 独立 API（服务端直连） {#standalone-apis}

| 领域 | 核心接口 | 能力 |
| :--- | :--- | :--- |
| **证件防伪 (Document Liveness)** | [`POST /v2/document-liveness`](/verifik-zh/resources/create-a-document-liveness) | 检测屏幕翻拍、打印复印、人像替换与数字篡改，并支持 AI 取证报告 |
| **生物识别与人脸** | [`POST /v2/face-recognition/liveness`](/verifik-zh/biometrics/liveness) [`POST /v2/face-recognition/compare`](/verifik-zh/biometrics/compare) [`POST /v2/face-recognition/compare-with-liveness`](/verifik-zh/biometrics/compare-with-liveness) [`POST /v2/face-recognition/search`](/verifik-zh/biometrics/search) | iBeta 2 级活体检测、1:1 人脸比对、1:N 检索与零知识 [HumanAuthn](/verifik-zh/biometrics/humanauthn) |
| **SmartScan OCR** | [`POST /v3/ocr/scan-studio`](/verifik-zh/ocr-engines/scan-studio) [`POST /v2/ocr/scan-gpt`](/verifik-zh/ocr-engines/scan-gpt) [`POST /v2/ocr/scan-prompt`](/verifik-zh/ocr-engines/scan-prompt) | 结构化证件识别、双面扫描与自定义提示词提取 |
| **通信验证码** | [`POST /v2/communication/email`](/verifik-zh/communication/email-otp) [`POST /v2/communication/sms`](/verifik-zh/communication/sms) [`POST /v2/communication/whatsapp`](/verifik-zh/communication/whatsapp) | 通过邮件、短信和 WhatsApp 发送一次性验证码 |

### 国家与专业核验目录（240+ 数据源）

| 产品方向 | 覆盖范围 | 浏览 |
| :--- | :--- | :--- |
| **身份核验** | 国民身份证、居留证件(CE/PPT/PEP)、税号、专业执照及 IP/手机号查询 | [eKYC 指南](/verifik-zh/identity/ekyc-identity-verification-guide) · [哥伦比亚身份证](/verifik-zh/identity/colombia) |
| **企业核验 (KYB)** | 企业注册登记、DIAN、RUES、欧盟 VIES、SIRENE、Companies House 与 GLEIF LEI | [KYB 指南](/verifik-zh/business-validation/kyb-business-verification-guide) · [RUES v3](/verifik-zh/business-validation/rues-complete-v3) |
| **车辆核验** | 车辆登记、号牌、VIN、保险(SOAT)、年检、违章与召回 | [车辆指南](/verifik-zh/vehicle-validation/vehicle-data-verification-guide) |
| **驾驶证** | 哥伦比亚 RUNT(Premium/Basic)、智利、秘鲁、安大略、佛罗里达、堪萨斯 | [驾驶证](/verifik-zh/driver-validation) |
| **背景调查与制裁** | 司法/警方记录、各国 PEP、OFAC、联合国、Interpol、Europol 及 100+ 观察名单 | [背景调查](/verifik-zh/background-check) |
| **医疗** | 阿根廷(SISA)、巴西(CRM)、智利(RNPI)、哥伦比亚(RETHUS/ADRES/RUAF)、墨西哥、巴拿马(MINSA)、HHS OIG | [医疗验证](/verifik-zh/health) |
| **选举与法律** | 哥伦比亚与印度 EPIC 选民查询、律师资质、司法案件、SIGEP、COPNIA | [选举记录](/verifik-zh/voting-records) · [SmartCheck 目录](/verifik-zh/smartcheck) |

---

## 编排与报告（SmartBatch 与 SmartReports） {#orchestration-and-dossiers}

| 能力 | 核心接口 | 适用场景 |
| :--- | :--- | :--- |
| **无界面一键报告** | [`POST /v2/smart-reports/run`](/verifik-zh/smart-reports/run-a-smart-report) | 执行预设（`systemKey`）、计算 `verificationScore`、生成 HTML/PDF 并发送邮件与 Webhook（`<= 5` 行同步 / `> 5` 行异步） |
| **预设与配置** | `GET /v2/smart-batch-presets` · `POST /v2/batch-configurations` | 免费查看输入 Schema 与 `estimatedCreditsPerRow`（[SmartReports](/verifik-zh/smart-reports)） |
| **单次异步队列** | `https://async.verifik.co/v2/...?type=queue` | 将慢速查询入队（返回 `202`）并通过 Webhook 接收结果（[异步队列](/verifik-zh/smart-batch/async-queue)） |
| **大批量任务** | `POST /v2/smart-batches` · `POST /v2/smart-batches/from-file` | 最多支持 20,000 行变量串联（`{{results.N.*}}`）（[SmartBatch](/verifik-zh/smart-batch)） |

---

## 管理、计费与隐私 API {#management-billing-and-privacy}

| 资源 | 核心接口 | 文档 |
| :--- | :--- | :--- |
| **项目与流程** | `GET/POST /v3/projects` · `PUT /v3/project-flows/{id}` | [创建项目](/verifik-zh/resources/projects/projects-create) · [更新流程](/verifik-zh/resources/project-flows/project-flows-update) |
| **Webhooks** | `POST /v2/webhooks` | [Webhooks](/verifik-zh/resources/webhooks) · [创建 Webhook](/verifik-zh/resources/create-a-webhook) |
| **积分与账户** | `GET /v2/clients/me` · `GET /v2/credits` | [账户信息](/verifik-zh/clients/account-information) · [积分记录](/verifik-zh/resources/list-all-credit-records) |
| **用量与成本中心** | `GET /v2/usage` (免费, 60 req/min) · `POST /v2/cost-centers` | [Usage API](/verifik-zh/resources/usage) · [成本中心](/verifik-zh/resources/cost-centers) |
| **团队与权限** | 子团队、按国家隔离与角色权限 | [团队与访问控制](/verifik-zh/team-and-access/overview-and-roles) |
| **数据保留与擦除** | `GET /v2/data-retention/policy` · `PUT /v2/client-settings/data` · `DELETE /v2/app-registrations/{id}/data` | [数据保留概览](/verifik-zh/resources/data-retention/data-retention-overview) |

---

## 对比与混合架构

| | 托管流程（`SmartEnroll` / `SmartAccess`） | 独立 API | `SmartBatch` 与 `SmartReports` |
| :--- | :--- | :--- | :--- |
| **集成工作量** | 低 — 创建链接 + 接收 Webhook | 低〜中 — 直接发起 HTTP 请求 | 低〜中 — 预设或批处理配置 |
| **终端用户界面** | 有 — 托管界面或自托管接口 | 无 — 仅服务端调用 | 无 — 服务端 / 控制台 |
| **多源串联** | 有 — 在 Project Flow 中配置 | 单次请求对应一项能力 | 有 — 变量串联（`{{results.N.*}}`）+ 评分 + PDF |
| **执行方式** | 异步（用户交互 + Webhook） | 同步（或通过 `async.verifik.co` 返回 `202`） | 同步（`<= 5` 行）或异步（`> 5` 行） |

**可以组合使用吗？** 可以。常见生产架构是：用户注册走 **SmartEnroll**，防伪与去重调用 **Document Liveness** 和 **Face Search (1:N)**，合规建档用 **SmartReports** 输出 PDF，预算分摊与合规删除使用 **Usage API** 和 **Data Retention API**。

> **NOTE: 专用认证文档**
无密码登录、OIDC/JWKS、Passkeys 与 Step-Up 认证文档位于 [Access API](/verifik-zh/access)。

---

## 快速开始

    }
      title="认证与令牌"
      description="通过邮箱/手机获取 Bearer JWT，或在 Smart-Agent 中创建 API 令牌。"
      link="/verifik-zh/authentication/api-key-access-via-email"
      cta="获取令牌"
    />

    }
      title="SmartCheck 目录"
      description="按国家筛选 51 个国家和地区、240+ 身份、企业、车辆和制裁接口。"
      link="/verifik-zh/smartcheck"
      cta="浏览 SmartCheck"
    />

    }
      title="配置 Webhooks"
      description="实时接收 SmartEnroll、SmartBatch 和 SmartAccess 的 HMAC 签名通知。"
      link="/verifik-zh/resources/webhooks"
      cta="配置 Webhooks"
    />

    }
      title="连接 AI 与 MCP"
      description="让 Cursor、Claude 或 VS Code 通过 MCP 安全发现接口 Schema 和积分成本。"
      link="/verifik-zh/ai/mcp"
      cta="连接 MCP"
    />
