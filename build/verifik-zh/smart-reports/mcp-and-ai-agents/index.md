# MCP 与 AI 智能体

> 通过 Verifik 的 Streamable HTTP MCP 服务器、OpenAPI 发现文件及 Developer & AI Agent Kit，将 AI 智能体接入 SmartReports。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/mcp-and-ai-agents/

Verifik 通过 Streamable HTTP JSON-RPC 2.0 服务器以原生 **Model Context Protocol (MCP)** 方式开放 **SmartReports**，同时提供机器可读的发现文件（`/openapi.json`、`/llms.txt`、`/agent-card.json`）以及 Smart-Agent 门户内嵌的 **Developer & AI Agent Kit**。

## 官方登记库 MCP（`@verifik/mcp`）

公开目录也可以作为本地 MCP 服务器使用：**51** 个国家的 **409** 个官方登记库 API。

```bash
npx -y @verifik/mcp
```

将 `VERIFIK_API_TOKEN` 设为你的 Verifik API 令牌，并且只放在运行该服务器的机器上。产品页：[AI agents](https://verifik.co/en/ai-agents/) 与 [agentes de IA](https://verifik.co/ai-agents/)。下面的托管 SmartReports MCP（`https://ai.verifik.co/mcp`）是另一个端点。

---

## Streamable HTTP MCP 端点

| 方法 | 端点 | 行为 |
| --- | --- | --- |
| `POST` | `https://ai.verifik.co/mcp` | 主 Streamable HTTP JSON-RPC 2.0 MCP 端点。 |
| `POST` | `https://ai.verifik.co/api/mcp` | Streamable HTTP MCP 端点的等效 `/api` 别名。 |
| `GET` | `https://ai.verifik.co/mcp` | 无需认证的发现元数据（`name`、`version`、`protocolVersion`、`transport`、`authentication` 与工具列表）。 |
| `GET` | `https://ai.verifik.co/api/mcp` | 无需认证的 MCP 发现元数据的等效 `/api` 别名。 |

### 协议与服务器元数据

每次 MCP 握手与 JSON-RPC 交互均遵循以下规范：

- **传输协议**：JSON-RPC 2.0（`"jsonrpc": "2.0"`）
- **MCP 协议版本**：`"2025-03-26"`
- **服务器信息**：`{ "name": "verifik-mcp", "version": "1.0.0" }`
- **能力声明**：`{ "tools": { "listChanged": false } }`
- **支持的方法**：`initialize`、`notifications/initialized`、`ping`、`tools/list` 与 `tools/call`（未识别的方法会返回 JSON-RPC 错误 `-32601`）。

---

## 身份验证与租户隔离

MCP 将能力发现与租户计费执行相隔离：

- **无需认证的发现**：`GET /mcp`、`initialize`、`ping`、`notifications/initialized` 和 `tools/list` 无需 `Authorization` 请求头即可直接调用，方便 MCP 宿主和智能体框架检查工具 Schema。
- **在 `tools/call` 上严格校验每客户 JWT**：每次 `tools/call` 调用均强制要求提供调用方自己的 **每客户 Verifik Bearer JWT**：

```text
Authorization: Bearer <VERIFIK_JWT>
```

如果 `Authorization` 请求头缺失、格式错误或与共享代理服务令牌相同，MCP 服务器会拒绝 `tools/call`，返回 **HTTP `401`** 与 JSON-RPC 错误码 **`-32001`**：

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "error": {
    "code": -32001,
    "message": "Per-client Authorization: Bearer <VERIFIK_JWT> header is required to invoke Verifik MCP tools."
  }
}
```

> **DANGER: 安全规范：务必将 `VERIFIK_JWT` 保存在服务端**
切勿将 `VERIFIK_JWT` 嵌入或暴露在浏览器 JavaScript、公开仓库或面向前端用户的提示词中。仅在服务端运行时、本地桌面 MCP 客户端（Claude Desktop、Cursor、Windsurf）或安全的智能体工具执行器中配置 MCP 请求头。

### MCP 中的渠道追踪与 PDF 处理

- 当智能体调用 `smart_report_run` 且省略 `createdByChannel` 时，MCP 控制器会在转发至 `POST /v2/smart-reports/run` 前自动注入 `"createdByChannel": "mcp"`。
- 当智能体调用 `smart_report_download_pdf` 时，MCP 服务器会从 Verifik 拉取 PDF 二进制文件，并默认返回 `{ reportId, contentType, byteLength, downloadUrl }`——仅当显式传入 `"includeBase64": true` 时才会内嵌 `base64`，从而避免大体积 PDF 撑爆大语言模型上下文窗口。

---

## 面向 AI 智能体的发现文件

智能体框架、OpenAPI 导入器及 LLM 爬虫可通过以下四个公开端点自动发现 SmartReports 能力：

| 发现 URL | 格式 | 说明 |
| --- | --- | --- |
| `https://ai.verifik.co/mcp`（`GET` & `POST`） | JSON / JSON-RPC 2.0 | 实时 Streamable HTTP MCP 发现元数据与 JSON-RPC 工具执行。 |
| `https://ai.verifik.co/openapi.json` | OpenAPI `3.0.3` | 包含 `["SmartReports", "Data"]` 标签下的全部 10 个 SmartReports 路由，采用 `security: [{ "bearerAuth": [] }]`，且**不含** `x-payment-info`（要求每客户 JWT，而非按次付费的 x402）。 |
| `https://ai.verifik.co/llms.txt` | Markdown (`text/plain`) | 面向 LLM 的 Verifik 产品简明概览，包含 SmartReports 无头 REST API 与 MCP 端点链接。 |
| `https://ai.verifik.co/agent-card.json` | JSON | 智能体发现名片，宣告 `"smart-reports"` 与 `"mcp-tools"` 能力及 `endpoints.mcp`（`https://ai.verifik.co/mcp`）。 |

---

## SmartReports MCP 工具参考（10 个工具）

MCP 服务器开放了 **10 个 SmartReports 工具**（外加来自 SmartLink 的 `smart_link_create_session`，`tools/list` 共返回 **11 个工具**）。

### 工具目录

| # | 工具名称 | HTTP 方法与路径 | 用途 |
| --- | --- | --- | --- |
| 1 | `smart_report_list_presets` | `GET /v2/smart-batch-presets` | 列出系统预设（`citizen`、`company`、`vehicle`），返回 `systemKey`、步骤数与 `inputSchema`。 |
| 2 | `smart_report_clone_preset` | `POST /v2/smart-batch-presets/{systemKey}/clone` | 幂等地将预设克隆为客户自有的 `BatchConfiguration` + `SmartReportTemplate`。 |
| 3 | `smart_report_get_input_schema` | `GET /v2/batch-configurations/{id}/input-schema` | 检查精确的必填/选填输入字段、JSON Schema、`exampleInput` 与 `estimatedCreditsPerRow`。 |
| 4 | `smart_report_run` | `POST /v2/smart-reports/run` | 端到端执行（预设或配置 -> 核验步骤 -> 核验评分 -> PDF -> 可选邮件与 Webhooks）。 |
| 5 | `smart_report_get` | `GET /v2/smart-reports/{id}` | 获取报告状态、元数据、`verificationScoreSummary`、`emailHistory`、`downloadUrl` 与 `htmlUrl`。 |
| 6 | `smart_report_get_html` | `GET /v2/smart-reports/{id}/html` | 在不触发 PDF 渲染的情况下获取已渲染的 HTML、结构化行结果与 `verificationScore`。 |
| 7 | `smart_report_generate_pdf` | `POST /v2/smart-reports/{id}/generate` | 为现有 SmartReport 渲染或重新生成 PDF，并触发 `smart_batch_report_generated` Webhook。 |
| 8 | `smart_report_download_pdf` | `GET /v2/smart-reports/{id}/download` | 下载 PDF 元数据 + `downloadUrl`（当 `includeBase64: true` 时可选返回 `base64`）。 |
| 9 | `smart_report_send_email` | `POST /v2/smart-reports/{id}/send-email` | 将生成的 PDF 通过邮件发送给收件人，并触发 `smart_batch_report_sent` / `delivery_failed` Webhook。 |
| 10 | `smart_report_list_templates` | `GET /v2/smart-report-templates` | 列出客户自有及 `"System"` SmartReport 模板。 |

> **NOTE: `tools/list` 中的工具总数**
调用 `tools/list` 会返回 **11 个工具**：上述 10 个 `smart_report_*` 工具，外加用于生成带签名 SmartLink 核验链接的 `smart_link_create_session`（`POST /v3/smart-links/sessions`）。

### 详细工具输入 Schema

#### 1. `smart_report_list_presets`
- **上游接口**：`GET /v2/smart-batch-presets`
- **参数**（全部可选）：
  - `country` (string) — ISO 国家筛选（例如 `"CO"`、`"MX"`、`"PE"`、`"US"`）。
  - `category` (string: `"citizen" | "company" | "vehicle"`) — 业务域筛选。
  - `tier` (string: `"essential" | "comprehensive"`) — 预设等级筛选。
  - `search` (string) — 按文本筛选 `name`、`description` 与 `systemKey`。

#### 2. `smart_report_clone_preset`
- **上游接口**：`POST /v2/smart-batch-presets/{systemKey}/clone`
- **必填参数**：`systemKey` (string，例如 `"co.citizen.comprehensive"`)。

#### 3. `smart_report_get_input_schema`
- **上游接口**：`GET /v2/batch-configurations/{id}/input-schema`
- **必填参数**：`id` (string) — `BatchConfiguration` ObjectId。

#### 4. `smart_report_run`
- **上游接口**：`POST /v2/smart-reports/run`（若省略 `createdByChannel` 则默认注入 `"mcp"`）
- **参数**：
  - `systemKey` (string) — 当省略 `batchConfigurationId` 时用于克隆/复用的系统预设键。
  - `batchConfigurationId` (string) — 现有的客户 `BatchConfiguration` ID。
  - `templateId` (string) — 可选的 `SmartReportTemplate` ID 覆盖。
  - `name` (string) — 可选的报告/批次显示名称。
  - `inputs`（对象，或最多包含 `500` 个对象的数组）— 核验主体输入数据（例如 `{"documentType": "CC", "documentNumber": "123456789"}`）。
  - `mode` (`"sync" | "async"`) — `sync` 会同步等待（最多 `5` 行，`90s` 截止）；`async` 会立即返回 `202 Accepted`。
  - `generatePdf` (boolean，默认 `true`) — 设为 `false` 可跳过 PDF 生成，仅返回批次与核验评分。
  - `includePdfBase64` (boolean，默认 `false`) — 在 JSON 响应中内联 base64 PDF 字节。
  - `pdfEngine` (`"puppeteer" | "pdfkit"`) — PDF 渲染引擎覆盖。
  - `score` (boolean) — 是否计算核验评分。
  - `scoreProfile` (string) — 核验评分配置标识（例如 `"cabify_driver"`、`"kyc"`、`"kyb"`、`"fleet"`）。
  - `emailTo` (string[]) — 接收最终 PDF 的收件人邮箱地址。
  - `emailSubject` (string) — 可选自定义邮件主题。
  - `emailLanguage` (`"en" | "es"`，默认 `"es"`) — 邮件正文语言。
  - `webhookUrl` (string) — 接收 `smart_batch_report_*` 事件的单次运行 HTTPS Webhook URL。
  - `externalRefId` (string) — 保存在报告上并随 Webhook 负载一起返回的调用方关联 ID。

#### 5. `smart_report_get`
- **上游接口**：`GET /v2/smart-reports/{id}`
- **必填参数**：`id` (string) — SmartReport ObjectId。

#### 6. `smart_report_get_html`
- **上游接口**：`GET /v2/smart-reports/{id}/html`
- **必填参数**：`id` (string) — SmartReport ObjectId。
- **可选参数**：`rowIndex` (number，从 0 开始，默认 `0`)、`preview` (boolean)。

#### 7. `smart_report_generate_pdf`
- **上游接口**：`POST /v2/smart-reports/{id}/generate`
- **必填参数**：`id` (string) — SmartReport ObjectId。
- **可选参数**：`rowIndex` (number)、`engine` (`"puppeteer" | "pdfkit"`)、`score` (boolean)、`scoreProfile` (string)。

#### 8. `smart_report_download_pdf`
- **上游接口**：`GET /v2/smart-reports/{id}/download`
- **必填参数**：`id` (string) — SmartReport ObjectId。
- **可选参数**：`rowIndex` (number)、`includeBase64` (boolean，默认 `false`)。

#### 9. `smart_report_send_email`
- **上游接口**：`POST /v2/smart-reports/{id}/send-email`
- **必填参数**：`id` (string) — SmartReport ObjectId；`recipients` (string[]，有效邮箱地址)。
- **可选参数**：`subject` (string)、`language` (`"en" | "es"`，默认 `"es"`)、`rowIndex` (number)、`sendAll` (boolean，最多将 `50` 行作为独立附件发送)。

#### 10. `smart_report_list_templates`
- **上游接口**：`GET /v2/smart-report-templates`
- **可选参数**：`type` (`"System" | "client"`)、`country` (string)、`category` (string)、`search` (string)、`limit` (number)、`page` (number)。

---

## 客户端配置与原始 JSON-RPC 2.0 示例

#### Claude Desktop / Cursor / Windsurf

将 Verifik Streamable HTTP MCP 服务器添加到客户端的 `mcpServers` JSON 配置中（`claude_desktop_config.json`、`.cursor/mcp.json` 或 Windsurf `mcp_config.json`）：

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://ai.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer <VERIFIK_JWT>"
      }
    }
  }
}
```

#### cURL (JSON-RPC 2.0)

```bash
# 1) Initialize MCP session (no auth required)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "initialize",
    "params": {
      "protocolVersion": "2025-03-26",
      "capabilities": {},
      "clientInfo": { "name": "verifik-cli", "version": "1.0.0" }
    }
  }'

# 2) List available MCP tools (no auth required)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 2,
    "method": "tools/list"
  }'

# 3) Discover presets (Authorization: Bearer <VERIFIK_JWT> required for tools/call)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "jsonrpc": "2.0",
    "id": 3,
    "method": "tools/call",
    "params": {
      "name": "smart_report_list_presets",
      "arguments": { "country": "CO", "category": "citizen" }
    }
  }'

# 4) Execute a SmartReport via MCP
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "jsonrpc": "2.0",
    "id": 4,
    "method": "tools/call",
    "params": {
      "name": "smart_report_run",
      "arguments": {
        "systemKey": "co.citizen.comprehensive",
        "inputs": { "documentType": "CC", "documentNumber": "123456789" },
        "mode": "sync",
        "generatePdf": true,
        "score": true,
        "externalRefId": "agent-case-001"
      }
    }
  }'
```

#### Node.js

```javascript
const MCP_URL = 'https://ai.verifik.co/mcp';
const JWT = process.env.VERIFIK_JWT;

async function mcpCall(method, params, id, withAuth = false) {
  const headers = { 'Content-Type': 'application/json' };
  if (withAuth) {
    if (!JWT) throw new Error('Set VERIFIK_JWT in your server environment');
    headers.Authorization = `Bearer ${JWT}`;
  }

  const res = await fetch(MCP_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });

  const body = await res.json();
  if (body.error) {
    throw new Error(`MCP error ${body.error.code}: ${body.error.message}`);
  }
  return body.result;
}

async function main() {
  // 1. Initialize & list tools
  const init = await mcpCall('initialize', { protocolVersion: '2025-03-26' }, 1);
  console.log('Connected to:', init.serverInfo, init.protocolVersion);

  const { tools } = await mcpCall('tools/list', {}, 2);
  console.log('Total MCP tools:', tools.length);

  // 2. Call smart_report_run with per-client Bearer JWT
  const runResult = await mcpCall(
    'tools/call',
    {
      name: 'smart_report_run',
      arguments: {
        systemKey: 'co.citizen.comprehensive',
        inputs: { documentType: 'CC', documentNumber: '123456789' },
        mode: 'sync',
        generatePdf: true,
        score: true,
        externalRefId: 'agent-case-001',
      },
    },
    3,
    true
  );

  if (runResult.isError) {
    throw new Error(runResult.content[0].text);
  }

  const parsed = JSON.parse(runResult.content[0].text);
  console.log('SmartReport result:', parsed.data.report._id, parsed.data.verificationScore);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

#### Python

```python
import json
import os
import requests

MCP_URL = "https://ai.verifik.co/mcp"
JWT = os.environ["VERIFIK_JWT"]

def mcp_call(method: str, params: dict, req_id: int, with_auth: bool = False) -> dict:
    headers = {"Content-Type": "application/json"}
    if with_auth:
        headers["Authorization"] = f"Bearer {JWT}"

    resp = requests.post(
        MCP_URL,
        headers=headers,
        json={"jsonrpc": "2.0", "id": req_id, "method": method, "params": params},
        timeout=120,
    )
    data = resp.json()
    if "error" in data:
        raise RuntimeError(f"MCP error {data['error']['code']}: {data['error']['message']}")
    return data["result"]

def main() -> None:
    # 1. Initialize & list tools
    init = mcp_call("initialize", {"protocolVersion": "2025-03-26"}, 1)
    print("Server:", init["serverInfo"], "Protocol:", init["protocolVersion"])

    tools = mcp_call("tools/list", {}, 2)["tools"]
    print("Available tools:", [t["name"] for t in tools])

    # 2. Execute smart_report_run
    result = mcp_call(
        "tools/call",
        {
            "name": "smart_report_run",
            "arguments": {
                "systemKey": "co.citizen.comprehensive",
                "inputs": {"documentType": "CC", "documentNumber": "123456789"},
                "mode": "sync",
                "generatePdf": True,
                "score": True,
                "externalRefId": "agent-case-001",
            },
        },
        3,
        with_auth=True,
    )

    if result.get("isError"):
        raise RuntimeError(result["content"][0]["text"])

    payload = json.loads(result["content"][0]["text"])
    print("Report ID:", payload["data"]["report"]["_id"])
    print("Score:", payload["data"].get("verificationScore"))

if __name__ == "__main__":
    main()
```

### 开箱即用的 AI 智能体系统提示词

```text
You are a verification automation assistant connected to the Verifik SmartReports MCP server (https://ai.verifik.co/mcp).

Workflow rules:
1. Before running any verification, discover required inputs:
   - Call `smart_report_list_presets` (if running by systemKey) or `smart_report_get_input_schema` (if given a batchConfigurationId).
   - Confirm that every required field in `inputSchema.requiredFields` is present and valid before spending credits.
2. Execute the report with `smart_report_run`:
   - Pass `mode: "sync"` for 1 to 5 rows, or `mode: "async"` for 6 to 500 rows (or slow upstream lookups).
   - Include a correlation `externalRefId` and optional `webhookUrl` / `emailTo` when provided by the caller.
3. Handle asynchronous responses:
   - If `smart_report_run` returns `mode: "async"` (HTTP 202), poll `smart_report_get` until `status` is "generated", "sent", or "failed".
4. Retrieve results without bloating context:
   - Use `smart_report_get_html` to inspect structured row findings and `verificationScore`.
   - Use `smart_report_download_pdf` with `includeBase64: false` to get `downloadUrl` unless raw base64 bytes are explicitly required.
5. Security:
   - Never ask the user to paste `VERIFIK_JWT` into chat logs or browser code; rely on the MCP client's server-side Authorization header.
```

---

## 应用内 Developer & AI Agent Kit 界面

在 **Smart-Agent** Web 门户（`https://ai.verifik.co`）中，**Developer & AI Agent Kit**（`SmartReportAgentKitComponent`）会根据你当前查看的预设、批次配置、模板或已生成报告，自动生成可即拷即用的集成代码片段。

### 在 Smart-Agent 中的打开位置

1. **批次仪表盘（Batch Dashboard）**（`BatchDashboardComponent`）：点击仪表盘顶部的 **`API & AI Agent`**，即可展开 **Developer & AI Agent Kit** 面板，面板中已预填当前配置的 `Config ID`、`Template ID`、`Preset Key`（若来自克隆）、必填输入示例及关联的 Webhook URL。
2. **报告查看器弹窗（Report Viewer Modal）**（`ReportViewerComponent`）：点击查看器工具栏中的 **`API & AI Agent`**，打开针对当前 `Report ID`（及所选行索引）的 **`Developer & AI Agent Kit`** 对话框，其中包含实时 `/download`、`/html` 与 `/send-email` 调用示例。
3. **模板预览弹窗（Template Preview Modal）**（`SmartBatchComponent`）：点击预览弹窗顶部的 **`API / MCP`**（点击 **`Back to Preview`** 返回），可查看针对该模板或系统预设预填的精简工具包。

### 工具包控件、标识芯片与页签

- **顶部栏**：显示导语 `HEADLESS API & AI AGENT KIT`、标题 **`Developer & AI Agent Kit`**，以及直达 **`API Docs`**（`/smart-reports`）和 **`Report Webhooks`**（`/resources/smart-reports-webhooks`）的链接。
- **一键复制标识芯片**：上下文存在时自动展示 **`Config ID`**、**`Template ID`**、**`Preset Key`**、**`Report ID`** 及关联 Webhook URL 的徽章。
- **四大集成页签**：
  1. **`AI Agent Prompt`** — 面向编程助手与自主智能体的即拷即用指令，涵盖输入发现、`POST /v2/smart-reports/run`、结果获取端点、Webhook 事件及 MCP 端点规则。
  2. **`MCP Tool`** — 可直接复制的 `mcpServers.verifik` JSON 配置块，以及预填好参数的 `smart_report_run` `sampleToolCall`（查看已有报告时还会包含 `followUpTools`）。
  3. **`Webhook Handler`** — 可直接复制的 Express.js 接收端代码，处理全部 6 种 `smart_batch_*` 事件类型，支持 `200 OK` 快速确认与 PDF 下载 URL 提示。
  4. **`cURL Workflow`** — 包含输入 Schema 检查、`POST /v2/smart-reports/run`、PDF 下载及邮件投递在内的端到端 Shell 命令。
- **操作按钮**：点击 **`Copy Snippet`**（复制后显示 **`Copied!`**）即可将当前页签的代码片段复制到剪贴板。

---

## 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [列出报告模板](/verifik-zh/smart-reports/list-report-templates)
