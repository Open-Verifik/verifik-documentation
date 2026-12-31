# AI 与 MCP

> 通过 OAuth 2.1 或 Bearer MCP，将 Antigravity、Claude Code、Cursor、VS Code Copilot、Claude Desktop、Windsurf、Codex、ChatGPT 和 Zed 连接到 Verifik 的核验目录、SmartEnroll、SmartScan、证件活体检测、Webhook 和 MCP Apps。
> Canonical docs: https://docs.verifik.co/verifik-zh/ai/mcp/

Verifik 通过 **Model Context Protocol（MCP）** 开放其线上核验平台：包括**覆盖 51 个国家的 240 多个有文档的国家接口**，用于身份、企业、交通/车辆、背景调查和 OCR；以及 **40 多个精选工具和平台领域工具**，用于 SmartEnroll + HumanID、证件活体检测、SmartScan、Webhook、SmartFleet、统一套餐、全球负面媒体、Reports B2C 和交互式 MCP Apps。

MCP 服务器会准确发现您账户中已启用的 API，既支持 **OAuth 2.1 浏览器登录（PKCE + Dynamic Client Registration）**，也支持 **Bearer API 令牌**，并在本地验证工具参数，自动执行保密与安全防护措施。

> **TIP: 还需要可移植的 Agent Skills 和原始 Markdown 文档吗？**
请阅读 [Agent Skills 指南](/verifik-zh/ai/skills)（`https://docs.verifik.co/skill.md`），或获取 [`/llms.txt`](https://docs.verifik.co/llms.txt)、[`/llms-api.txt`](https://docs.verifik.co/llms-api.txt) 和 [`/openapi.json`](https://docs.verifik.co/openapi.json)。每个文档页面还提供原始 `.md` 版本（例如 [`/ai/mcp.md`](https://docs.verifik.co/ai/mcp.md)）。

## 一键安装与交互式配置生成器

使用 **OAuth 2.1 浏览器登录**或 **Bearer 令牌**配置托管的 Streamable HTTP（`https://mcp.verifik.co/mcp`），或配置本地 stdio（`npx -y @verifik/mcp`）。在复制配置或启动一键安装之前，可以开启**只读模式**，并按国家或 `base_category` 缩小工具列表：

## 快速集成提示词

将此提示词粘贴到 **Antigravity**、**Cursor**、**Claude Code**、**VS Code Copilot** 或 **Codex** 中，您的智能体便会自动遵循 Verifik 的免费目录发现和人工审批规则：

---

## Authentication: OAuth 2.1 (PKCE + DCR) & Bearer Tokens

托管的 MCP 接口（`https://mcp.verifik.co/mcp`）支持两种身份验证方式：

### 1. OAuth 2.1 浏览器登录（推荐用于交互式客户端）
现代 MCP 客户端（Antigravity、Claude Code、Cursor、VS Code、ChatGPT、Zed）可以直接连接 `https://mcp.verifik.co/mcp`，**无需手动粘贴 API 令牌**。Verifik 发布标准的 OAuth 2.1 发现元数据，支持 PKCE（`S256`）和 Dynamic Client Registration（DCR）：

- **受保护资源元数据**：`GET https://mcp.verifik.co/.well-known/oauth-protected-resource`
- **授权服务器元数据**：`GET https://mcp.verifik.co/.well-known/oauth-authorization-server`
- **OAuth 接口**：`/oauth/register`（DCR）、`/oauth/authorize`（PKCE 浏览器授权同意）、`/oauth/token`（授权码交换与刷新）
- **权限范围**：
  - `mcp:read` — 只读访问（目录发现、账户状态、列出项目/扫描/Webhook/套餐；阻止会修改数据的工具）
  - `mcp:verify` — 完整的核验与管理权限（实时 KYC/KYB 查询、证件活体检测、SmartEnroll/Webhook 管理）
  - `mcp:sandbox` — 在支持的情况下，将执行限制为沙盒/不计费的测试模式

### 2. Bearer API 令牌（无界面、CI 与本地 stdio）
对于服务器到服务器的智能体、CI 任务或本地 stdio（`npx -y @verifik/mcp`）：
1. 打开 [Smart-Agent API 令牌](https://ai.verifik.co/settings/api-key)（**Settings → API Tokens**）并创建令牌。
2. 在托管的 HTTP 请求中传入 `Authorization: Bearer `（或 `x-api-key: `）；使用本地 stdio 时，请导出环境变量 `VERIFIK_API_TOKEN`。
3. 在[账单与额度](https://ai.verifik.co/add-credits)中充值额度，或使用[成本中心](https://ai.verifik.co/settings/cost-centers)划分支出范围。

> **WARNING: 付费调用前的人工审批**
先从免费的账户和目录查看开始（`verifik_account_status`、`verifik_list_catalog`、`verifik_get_feature`），然后在执行任何消耗额度的生产核验之前获得明确的人工批准（`AWAITING_HUMAN`）。切勿提交或打印 `VERIFIK_API_TOKEN`。

---

## 连接您的 AI 客户端（9 种客户端）

#### Antigravity 插件

从 **Antigravity Marketplace** 安装官方 **Verifik** 插件，即可零配置完成设置：
- 预配置的托管 MCP（`https://mcp.verifik.co/mcp`），支持一键 **OAuth 2.1 浏览器登录**
- 内置 KYC/KYB、证件活体检测和 SDK 集成的 **Agent Skills**
- 原生渲染两个交互式 **Verifik MCP Apps**（`ui://verifik/workbench.html` 和 `ui://reports/vehicle-report.html`）

或手动将其添加到您的 Antigravity MCP 配置中：

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp"
    }
  }
}
```

#### Claude Code

只需一条命令即可通过 OAuth 2.1 浏览器登录连接：

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp
```

或传入 Bearer API 令牌，并可选用国家/类别过滤器：

```bash
export VERIFIK_API_TOKEN="YOUR_API_TOKEN"
claude mcp add --transport http verifik "https://mcp.verifik.co/mcp?country=Colombia,Mexico&base_category=identity,business" \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### Cursor

点击上方配置生成器中的 **Install in Cursor**，或将 Verifik 添加到 `~/.cursor/mcp.json`（或 `.cursor/mcp.json`）：

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

如需使用 Bearer 令牌代替 OAuth 2.1，请加入 `"headers": { "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN" }`，或切换到本地 stdio（`"command": "npx"`、`"args": ["-y", "@verifik/mcp"]`）。

#### VS Code Copilot

点击上方的 **Install in VS Code**，或保存 `.vscode/mcp.json`（OAuth 2.1 开箱即用，无需输入密钥）：

```json
{
  "servers": {
    "verifik": {
      "type": "http",
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

如需改用 Bearer 令牌进行身份验证，请为 `verifikToken` 添加一个 `"promptString"` 输入项，并添加 `"headers": { "Authorization": "Bearer ${input:verifikToken}" }`。

#### Claude Desktop

在 **Settings → Connectors** 中使用 `https://mcp.verifik.co/mcp` 通过远程 MCP（OAuth 2.1）连接，或在 `claude_desktop_config.json` 中配置本地 stdio 服务器：

```json
{
  "mcpServers": {
    "verifik": {
      "command": "npx",
      "args": ["-y", "@verifik/mcp"],
      "env": {
        "VERIFIK_API_TOKEN": "YOUR_API_TOKEN",
        "VERIFIK_API_BASE": "https://api.verifik.co"
      }
    }
  }
}
```

#### Windsurf

打开 **Settings → Cascade → MCP Servers**，将 Verifik 添加到 `mcp_config.json`：

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

#### Codex

在 `~/.codex/config.toml` 中注册 Verifik MCP：

```toml
[mcp_servers.verifik]
url = "https://mcp.verifik.co/mcp"
bearer_token_env_var = "VERIFIK_API_TOKEN"
```

或通过 stdio 在本地运行：

```toml
[mcp_servers.verifik]
command = "npx"
args = ["-y", "@verifik/mcp"]

[mcp_servers.verifik.env]
VERIFIK_API_TOKEN = "YOUR_API_TOKEN"
VERIFIK_API_BASE = "https://api.verifik.co"
```

#### ChatGPT

1. 在 ChatGPT 的 **Settings → Connectors / Apps**（Developer Mode）中，点击 **Create Connector**。
2. 输入 Streamable HTTP MCP 服务器 URL：
   ```text
   https://mcp.verifik.co/mcp
   ```
3. 选择 **OAuth**（通过 PKCE + DCR 自动进行浏览器登录），或使用您的 `VERIFIK_API_TOKEN` 配置 **Bearer** 身份验证。

#### Zed

在 Zed 的 `settings.json` 中，将 Verifik 添加到 `context_servers` 下：

```json
{
  "context_servers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

或通过设置 `"command": { "path": "npx", "args": ["-y", "@verifik/mcp"], "env": { "VERIFIK_API_TOKEN": "YOUR_API_TOKEN" } }`，以 stdio 方式在本地运行。

---

## 精选工具集与平台领域工具集

除了动态代理您账户中**覆盖 51 个国家的 240 多个有文档的国家接口**外，`mcp.verifik.co/mcp` 还提供专门的精选工具集和领域工具集：

| 领域 | 提供的工具 | 要点 |
| --- | --- | --- |
| **账户与目录查询（免费）** | `verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature` | 查看当前统一订阅等级、额度余额、沙盒模式、准确的 schema 和实时额度费用 |
| **身份、企业与负面媒体** | `verifik_verify_citizen`, `verifik_verify_company`, `verifik_adverse_media`, `verifik_compliance_brief` | 引导式 KYC/KYB 筛查 + 全球负面媒体（`GET /v2/media/google-rss`，哥伦比亚为 `GET /v2/co/media/adverse`） |
| **证件活体检测与取证分析** | `verifik_document_liveness`, `verifik_list_document_liveness`, `verifik_get_document_liveness`, `verifik_delete_document_liveness` | 规范的 `screenReplayCalibration`、各流水线校准（`printedCopy`、`portraitSubstitution`、`digitalManipulation`）、质量标记，以及通过 `documentValidationId` 重新运行 SmartScan |
| **SmartEnroll 与 HumanID** | `verifik_list_projects`, `verifik_get_project`, `verifik_create_project`, `verifik_update_project`, `verifik_seed_demo_project`, `verifik_list_project_flows`, `verifik_get_project_flow`, `verifik_update_project_flow`, `verifik_list_app_registrations`, `verifik_get_app_registration`, `verifik_app_registration_stats`, `verifik_sync_app_registration`, `verifik_resend_enrollment_link` | 以编程方式完整配置 SmartEnroll 流程（`documents.documentLiveness`、`humanAuthn`、`liveness.kycType`、`storage.provider`、`onboardingSettings`）、`adminOverride`，以及重新发送注册链接 |
| **SmartScan 证件历史记录** | `verifik_list_document_scans`, `verifik_document_scans_summary`, `verifik_get_document_scan`, `verifik_manual_verify_scan`, `verifik_manual_name_review` | 按 `status`、`documentType`、`hasDocumentLiveness`、`livenessStatus`（`live`/`spoof`/`none`）搜索和筛选扫描记录，查看 KPI，并处理人工审核 |
| **核心 Webhook 与投递日志** | `verifik_list_webhooks`, `verifik_get_webhook`, `verifik_create_webhook`, `verifik_update_webhook`, `verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_test_webhook`, `verifik_list_webhook_events`, `verifik_get_webhook_event`, `verifik_resend_webhook_event` | 管理 `/v2/webhooks`、事件过滤器、带签名的 `POST /v2/webhooks/test`、不停机的密钥轮换和重新投递 |
| **统一套餐与 SmartFleet** | `verifik_list_subscription_plans`, `verifik_get_my_subscription`, `verifik_fleet_list_assets`, `verifik_fleet_list_alerts`, `verifik_fleet_list_watch_rules` | 查看统一全球套餐（`SmartBasic`–`SmartEnterprise`）、有效折扣以及 SmartFleet 资产/告警/规则 |
| **Reports B2C** | 15 个面向模型的工具 + 4 个仅供应用使用的 UI 辅助工具 | 搜索 B2C 车辆/个人报告产品、创建订单、查询状态、导出 PDF 并渲染交互式报告 |

### 交互式 MCP Apps

支持 **MCP Apps UI** 规范的 MCP 宿主（如 Antigravity 和 Claude Desktop）会自动渲染 Verifik 工具返回的交互式可视化视图：

- **Verifik Verification Workbench（`ui://verifik/workbench.html`）**：交互式检查面板，用于查看 KYC/KYB 核验卡片、证件活体检测取证流水线分数和账户状态。
- **Vehicle Report Viewer（`ui://reports/vehicle-report.html`）**：面向 Reports B2C 查询的丰富交互式车辆档案（登记、保险、年检、罚款以及可分享的 PDF 导出）。

---

## 安全的查询流程

指示每个智能体遵循以下 6 步流程：

1. 调用 **`verifik_account_status`**（免费），核实您的套餐等级、额度余额和沙盒模式。
2. 调用 **`verifik_list_catalog`**（免费），并按 `country`、`baseCategory`、`code` 或 `smartCheckOnly` 筛选。
3. 针对所选功能代码调用 **`verifik_get_feature`**（免费）。
4. 检查准确的 HTTP 方法、输入 JSON Schema 和额度费用。
5. 在首次发出消耗额度的请求之前，请求明确的人工批准（`AWAITING_HUMAN`）。
6. 执行已验证的工具调用，并安全处理个人身份信息，不要记录原始证件或令牌。

## 安全标志与按请求划分范围的过滤器

**托管的 Streamable HTTP** 和**本地 stdio** 均支持缩小所开放的工具范围，从而更快、更准确地选择工具：

| 筛选条件 | 本地 stdio 环境变量 | 托管 HTTP 查询参数 / 请求头 | 有效值 / 作用 |
| :--- | :--- | :--- | :--- |
| **只读模式** | `VERIFIK_MCP_READ_ONLY=true` | `?read_only=1` or `x-verifik-read-only: true` | 禁用所有会修改数据的工具（`POST`、`PUT`、`PATCH`、`DELETE`） |
| **国家筛选** | `VERIFIK_MCP_COUNTRY=Colombia,Mexico` | `?country=Colombia,Mexico` or `x-verifik-country` | 将目录工具限制为选定的国家 |
| **类别筛选** | `VERIFIK_MCP_BASE_CATEGORY=identity,transit` | `?base_category=identity,transit` or `x-verifik-base-category` | 确切的目录类别：`identity`、`business`、`transit`、`background_check`、`verification`、`OCR` |
| **功能允许列表** | `VERIFIK_MCP_CODES=code_1,code_2` | `?codes=code_1,code_2` or `x-verifik-codes` | 仅开放明确批准的功能代码 |
| **仅限 SmartCheck** | `VERIFIK_MCP_SMARTCHECK_ONLY=true` | `?smartcheck_only=1` or `x-verifik-smartcheck-only: true` | 将目录工具限制为支持 SmartCheck 的数据源 |

- **破坏性操作保护**：破坏性工具（`verifik_delete_webhook`、`verifik_rotate_webhook_secret`、`verifik_delete_document_liveness`、`face_recognition_persons_delete`）需要 `confirm: true` 和用户的明确批准。
- **精简输出**：过大的 base64 数据和二进制载荷会自动精简，以保护智能体的上下文窗口。

---

## Verifik MCP 服务一览

Verifik 提供两个不同的 MCP 接口，请根据您的工作流程选择合适的接口：

| 服务器 | 端点 | 范围 |
| :--- | :--- | :--- |
| **Verifik 平台与公开目录 MCP** | `https://mcp.verifik.co/mcp` | OAuth 2.1 + Bearer；覆盖 51 个国家的 240 多个有文档的国家接口 + SmartEnroll/HumanID、SmartScan、证件活体检测、Webhook、SmartFleet、统一套餐、Reports B2C 和 MCP Apps |
| **SmartReports MCP** | `https://ai.verifik.co/mcp` | 仅用于 SmartReports 和 Smart-Agent 的批量/PDF 报告编排工作流（11 个工具） |

[SmartReports MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)仅用于 SmartReports 工作流。请勿将这两个接口互相替代。

## 后续步骤

- [安装 Verifik Agent Skills（`skill.md` + 模块化领域技能）](/verifik-zh/ai/skills)
- [在 Smart-Agent 中创建生产 API 令牌](https://ai.verifik.co/settings/api-key)
- [在 SmartCheck Playground 中交互式测试接口](https://ai.verifik.co/postman)
- [浏览 SmartReports MCP 指南](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [查看 OpenAPI 3.1.0 规范](https://docs.verifik.co/openapi.json)
- [在 GitHub 上了解 `@verifik/mcp`](https://github.com/Open-Verifik/verifik-mcp)
