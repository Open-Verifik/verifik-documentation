# MCP と AI エージェント

> Verifik の Streamable HTTP MCP サーバー、OpenAPI ディスカバリファイル、および Developer & AI Agent Kit を使用して AI エージェントを SmartReports に接続します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/mcp-and-ai-agents/

Verifik は、Streamable HTTP JSON-RPC 2.0 サーバーを介した **Model Context Protocol（MCP）** によって **SmartReports** をネイティブに公開するとともに、機械可読なディスカバリファイル（`/openapi.json`、`/llms.txt`、`/agent-card.json`）および Smart-Agent ポータル内の **Developer & AI Agent Kit** を提供しています。

## 公式レジストリ MCP（`@verifik/mcp`）

公開カタログはローカル MCP サーバーとしても使えます。**51** か国、**409** の公式レジストリ API です。

```bash
npx -y @verifik/mcp
```

`VERIFIK_API_TOKEN` に Verifik API トークンを設定し、サーバーを動かすマシンだけに置いてください。製品ページ: [AI agents](https://verifik.co/en/ai-agents/)、[agentes de IA](https://verifik.co/ai-agents/)。下記のホスト型 SmartReports MCP（`https://ai.verifik.co/mcp`）は別エンドポイントです。

---

## Streamable HTTP MCP エンドポイント

| メソッド | エンドポイント | 動作 |
| --- | --- | --- |
| `POST` | `https://ai.verifik.co/mcp` | プライマリの Streamable HTTP JSON-RPC 2.0 MCP エンドポイント。 |
| `POST` | `https://ai.verifik.co/api/mcp` | Streamable HTTP MCP エンドポイント用の同等の `/api` エイリアス。 |
| `GET` | `https://ai.verifik.co/mcp` | 認証不要のディスカバリメタデータ（`name`、`version`、`protocolVersion`、`transport`、`authentication`、およびツール一覧）。 |
| `GET` | `https://ai.verifik.co/api/mcp` | 認証不要の MCP ディスカバリメタデータ用の同等の `/api` エイリアス。 |

### プロトコルとサーバーメタデータ

すべての MCP ハンドシェイクおよび JSON-RPC のやり取りは以下に準拠します。

- **ワイヤプロトコル**: JSON-RPC 2.0 (`"jsonrpc": "2.0"`)
- **MCP プロトコルバージョン**: `"2025-03-26"`
- **サーバー情報**: `{ "name": "verifik-mcp", "version": "1.0.0" }`
- **ケイパビリティ**: `{ "tools": { "listChanged": false } }`
- **サポートされるメソッド**: `initialize`、`notifications/initialized`、`ping`、`tools/list`、および `tools/call`（未認識のメソッドは JSON-RPC エラー `-32601` を返します）。

---

## 認証とテナント分離

MCP のディスカバリは、テナントへ課金される実行から分離されています。

- **認証不要のディスカバリ**: `GET /mcp`、`initialize`、`ping`、`notifications/initialized`、および `tools/list` は、MCP ホストやエージェントフレームワークがツールスキーマを確認できるよう、`Authorization` ヘッダーなしでそのまま動作します。
- **`tools/call` での厳格なクライアント別 JWT**: すべての `tools/call` 呼び出しでは、呼び出し元が提供する **クライアント別 Verifik Bearer JWT** が必須となります。

```text
Authorization: Bearer <VERIFIK_JWT>
```

`Authorization` ヘッダーが欠落している、形式が不正である、または共有プロキシサービストークンと一致する場合、MCP サーバーは **HTTP `401`** および JSON-RPC エラーコード **`-32001`** で `tools/call` を拒否します。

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

> **DANGER: セキュリティルール: `VERIFIK_JWT` はサーバー側に保持する**
`VERIFIK_JWT` をブラウザの JavaScript、公開リポジトリ、またはクライアント向けプロンプトに決して埋め込んだり公開したりしないでください。MCP ヘッダーは、サーバー側ランタイム、ローカルデスクトップ MCP クライアント（Claude Desktop、Cursor、Windsurf）、または安全なエージェントツールランナー内でのみ設定してください。

### MCP におけるチャネル追跡と PDF の扱い

- エージェントが `createdByChannel` を省略して `smart_report_run` を呼び出した場合、MCP コントローラーは `POST /v2/smart-reports/run` に転送する前に `"createdByChannel": "mcp"` を自動的に挿入します。
- エージェントが `smart_report_download_pdf` を呼び出した場合、大きな PDF によって LLM のコンテキストウィンドウが溢れないよう、MCP サーバーは Verifik から PDF バイナリを取得したうえでデフォルトで `{ reportId, contentType, byteLength, downloadUrl }` を返し、`"includeBase64": true` が明示的に要求された場合にのみ `base64` を埋め込みます。

---

## AI エージェント向けディスカバリファイル

エージェントフレームワーク、OpenAPI インポーター、および LLM クローラーは、4 つの公開エンドポイントを使用して SmartReports の機能を自動的に検出できます。

| ディスカバリ URL | 形式 | 詳細 |
| --- | --- | --- |
| `https://ai.verifik.co/mcp` (`GET` & `POST`) | JSON / JSON-RPC 2.0 | ライブの Streamable HTTP MCP ディスカバリメタデータおよび JSON-RPC ツール実行。 |
| `https://ai.verifik.co/openapi.json` | OpenAPI `3.0.3` | `["SmartReports", "Data"]` タグ配下の全 10 個の SmartReports ルートを含み、`security: [{ "bearerAuth": [] }]` を使用し、`x-payment-info` は含みません（従量課金 x402 ではなくクライアント別 JWT が必須）。 |
| `https://ai.verifik.co/llms.txt` | Markdown (`text/plain`) | SmartReports ヘッドレス REST API および MCP エンドポイントへのリンクを含む、LLM が読み取りやすい Verifik 製品の簡潔な概要。 |
| `https://ai.verifik.co/agent-card.json` | JSON | `"smart-reports"` および `"mcp-tools"` ケイパビリティと `endpoints.mcp`（`https://ai.verifik.co/mcp`）を公開するエージェントディスカバリカード。 |

---

## SmartReports MCP ツールリファレンス（全 10 ツール）

MCP サーバーは **10 個の SmartReports ツール** を公開しています（加えて SmartLink の `smart_link_create_session` があり、`tools/list` からは **合計 11 ツール** が返されます）。

### ツールカタログ

| # | ツール名 | HTTP メソッドとパス | 用途 |
| --- | --- | --- | --- |
| 1 | `smart_report_list_presets` | `GET /v2/smart-batch-presets` | `systemKey`、ステップ数、`inputSchema` を含むシステムプリセット（`citizen`、`company`、`vehicle`）を一覧取得します。 |
| 2 | `smart_report_clone_preset` | `POST /v2/smart-batch-presets/{systemKey}/clone` | プリセットをクライアント所有の `BatchConfiguration` + `SmartReportTemplate` へ冪等にクローンします。 |
| 3 | `smart_report_get_input_schema` | `GET /v2/batch-configurations/{id}/input-schema` | 正確な必須/任意入力フィールド、JSON Schema、`exampleInput`、および `estimatedCreditsPerRow` を確認します。 |
| 4 | `smart_report_run` | `POST /v2/smart-reports/run` | エンドツーエンド実行（プリセットまたは設定 -> 検証ステップ -> 検証スコア -> PDF -> 任意のメールおよび Webhook）。 |
| 5 | `smart_report_get` | `GET /v2/smart-reports/{id}` | レポートのステータス、メタデータ、`verificationScoreSummary`、`emailHistory`、`downloadUrl`、および `htmlUrl` を取得します。 |
| 6 | `smart_report_get_html` | `GET /v2/smart-reports/{id}/html` | PDF レンダリングなしで、レンダリング済み HTML、構造化行結果、および `verificationScore` を取得します。 |
| 7 | `smart_report_generate_pdf` | `POST /v2/smart-reports/{id}/generate` | 既存の SmartReport の PDF をレンダリングまたは再生成し、`smart_batch_report_generated` Webhook を発火します。 |
| 8 | `smart_report_download_pdf` | `GET /v2/smart-reports/{id}/download` | PDF メタデータ + `downloadUrl`（および `includeBase64: true` 指定時は任意の `base64`）をダウンロードします。 |
| 9 | `smart_report_send_email` | `POST /v2/smart-reports/{id}/send-email` | 生成済み PDF を受信者へメール送信し、`smart_batch_report_sent` / `delivery_failed` Webhook をトリガーします。 |
| 10 | `smart_report_list_templates` | `GET /v2/smart-report-templates` | クライアント所有および `"System"` の SmartReport テンプレートを一覧取得します。 |

> **NOTE: `tools/list` の合計ツール数**
`tools/list` を呼び出すと、**11 ツール** が返されます。上記の 10 個の `smart_report_*` ツールに加えて、署名付き SmartLink 検証リンクを生成する `smart_link_create_session`（`POST /v3/smart-links/sessions`）が含まれます。

### ツール入力スキーマ詳細

#### 1. `smart_report_list_presets`
- **上流 API**: `GET /v2/smart-batch-presets`
- **引数**（すべて任意）:
  - `country` (string) — ISO 国コードフィルタ（例: `"CO"`、`"MX"`、`"PE"`、`"US"`）。
  - `category` (string: `"citizen" | "company" | "vehicle"`) — ドメインフィルタ。
  - `tier` (string: `"essential" | "comprehensive"`) — プリセットティアフィルタ。
  - `search` (string) — `name`、`description`、および `systemKey` に対するテキストフィルタ。

#### 2. `smart_report_clone_preset`
- **上流 API**: `POST /v2/smart-batch-presets/{systemKey}/clone`
- **必須**: `systemKey` (string、例: `"co.citizen.comprehensive"`)。

#### 3. `smart_report_get_input_schema`
- **上流 API**: `GET /v2/batch-configurations/{id}/input-schema`
- **必須**: `id` (string) — `BatchConfiguration` の ObjectId。

#### 4. `smart_report_run`
- **上流 API**: `POST /v2/smart-reports/run`（省略時は `createdByChannel` がデフォルトで `"mcp"` に設定されます）
- **引数**:
  - `systemKey` (string) — `batchConfigurationId` を省略した場合にクローン/再利用するシステムプリセットキー。
  - `batchConfigurationId` (string) — 既存のクライアント `BatchConfiguration` ID。
  - `templateId` (string) — 任意の `SmartReportTemplate` ID 上書き指定。
  - `name` (string) — 任意のレポート/バッチ表示名。
  - `inputs` (object または最大 `500` 件のオブジェクト配列) — 検証対象の入力データ（例: `{"documentType": "CC", "documentNumber": "123456789"}`）。
  - `mode` (`"sync" | "async"`) — `sync` は完了まで待機（最大 `5` 行、期限 `90s`）。`async` は即座に `202 Accepted` を返します。
  - `generatePdf` (boolean、デフォルト `true`) — `false` を設定すると PDF 生成をスキップし、バッチと検証スコアのみを返します。
  - `includePdfBase64` (boolean、デフォルト `false`) — JSON レスポンスに base64 PDF バイト列をインラインで含めます。
  - `pdfEngine` (`"puppeteer" | "pdfkit"`) — PDF レンダリングエンジンの上書き指定。
  - `score` (boolean) — 検証スコアを計算するかどうか。
  - `scoreProfile` (string) — 検証スコアプロファイル識別子（例: `"cabify_driver"`、`"kyc"`、`"kyb"`、`"fleet"`）。
  - `emailTo` (string[]) — 完成した PDF を配信する受信者メールアドレス一覧。
  - `emailSubject` (string) — 任意のカスタムメール件名。
  - `emailLanguage` (`"en" | "es"`、デフォルト `"es"`) — メール本文の言語。
  - `webhookUrl` (string) — `smart_batch_report_*` イベントを受信する実行単位の HTTPS Webhook URL。
  - `externalRefId` (string) — レポートに保存され Webhook ペイロードにも含まれる呼び出し元の相関 ID。

#### 5. `smart_report_get`
- **上流 API**: `GET /v2/smart-reports/{id}`
- **必須**: `id` (string) — SmartReport の ObjectId。

#### 6. `smart_report_get_html`
- **上流 API**: `GET /v2/smart-reports/{id}/html`
- **必須**: `id` (string) — SmartReport の ObjectId。
- **任意**: `rowIndex` (number、0 始まり、デフォルト `0`)、`preview` (boolean)。

#### 7. `smart_report_generate_pdf`
- **上流 API**: `POST /v2/smart-reports/{id}/generate`
- **必須**: `id` (string) — SmartReport の ObjectId。
- **任意**: `rowIndex` (number)、`engine` (`"puppeteer" | "pdfkit"`)、`score` (boolean)、`scoreProfile` (string)。

#### 8. `smart_report_download_pdf`
- **上流 API**: `GET /v2/smart-reports/{id}/download`
- **必須**: `id` (string) — SmartReport の ObjectId。
- **任意**: `rowIndex` (number)、`includeBase64` (boolean、デフォルト `false`)。

#### 9. `smart_report_send_email`
- **上流 API**: `POST /v2/smart-reports/{id}/send-email`
- **必須**: `id` (string) — SmartReport の ObjectId、`recipients` (string[]、有効なメールアドレス)。
- **任意**: `subject` (string)、`language` (`"en" | "es"`、デフォルト `"es"`)、`rowIndex` (number)、`sendAll` (boolean、最大 `50` 行を個別の添付ファイルとして送信)。

#### 10. `smart_report_list_templates`
- **上流 API**: `GET /v2/smart-report-templates`
- **任意**: `type` (`"System" | "client"`)、`country` (string)、`category` (string)、`search` (string)、`limit` (number)、`page` (number)。

---

## クライアント設定と生 JSON-RPC 2.0 サンプル

#### Claude Desktop / Cursor / Windsurf

ご利用のクライアントの `mcpServers` JSON 設定（`claude_desktop_config.json`、`.cursor/mcp.json`、または Windsurf の `mcp_config.json`）に Verifik Streamable HTTP MCP サーバーを追加します。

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

### そのまま使える AI エージェント用システムプロンプト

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

## アプリ内 Developer & AI Agent Kit UI

**Smart-Agent** Web ポータル（`https://ai.verifik.co`）内では、**Developer & AI Agent Kit**（`SmartReportAgentKitComponent`）が、表示中のプリセット、バッチ設定、テンプレート、または生成済みレポートに合わせてコピー可能な統合スニペットを自動生成します。

### Smart-Agent での開き方

1. **バッチダッシュボード**（`BatchDashboardComponent`）: ダッシュボードヘッダーの **`API & AI Agent`** をクリックすると、アクティブな設定の `Config ID`、`Template ID`、`Preset Key`（クローンされている場合）、必須入力例、およびリンクされた Webhook URL が事前入力された拡張 **Developer & AI Agent Kit** パネルが開きます。
2. **レポートビューアモーダル**（`ReportViewerComponent`）: ビューアのツールバーにある **`API & AI Agent`** をクリックすると、アクティブな `Report ID`（および選択中の行インデックス）にスコープされた **`Developer & AI Agent Kit`** ダイアログが開き、ライブの `/download`、`/html`、`/send-email` 呼び出し例が表示されます。
3. **テンプレートプレビューモーダル**（`SmartBatchComponent`）: プレビューモーダルヘッダーの **`API / MCP`** をクリックすると（戻るには **`Back to Preview`** をクリック）、そのテンプレートまたはシステムプリセット用に事前入力されたコンパクトなキットを確認できます。

### キットの操作項目、チップ、タブ

- **ヘッダー**: アイブロウ `HEADLESS API & AI AGENT KIT`、タイトル **`Developer & AI Agent Kit`**、および **`API Docs`**（`/smart-reports`）と **`Report Webhooks`**（`/resources/smart-reports-webhooks`）への直接リンクを表示します。
- **ワンクリックコピー用識別子チップ**: **`Config ID`**、**`Template ID`**、**`Preset Key`**、**`Report ID`**、および設定されている場合はリンクされた Webhook URL のコンテキストバッジを表示します。
- **4 つの統合タブ**:
  1. **`AI Agent Prompt`** — 入力ディスカバリ、`POST /v2/smart-reports/run`、取得エンドポイント、Webhook イベント、および MCP エンドポイントルールを含む、コーディングアシスタントや自律型エージェントにそのまま貼り付けられる指示文です。
  2. **`MCP Tool`** — コピー可能な `mcpServers.verifik` JSON ブロックに加え、`smart_report_run` 用の事前入力済み `sampleToolCall`（アクティブなレポートを表示中は `followUpTools` も含む）を提供します。
  3. **`Webhook Handler`** — 全 6 種類の `smart_batch_*` イベントタイプを処理し、`200 OK` の高速応答と PDF ダウンロード URL のヒントを備えた、そのまま使える Express.js 受信コードです。
  4. **`cURL Workflow`** — 入力スキーマの確認、`POST /v2/smart-reports/run`、PDF ダウンロード、およびメール配信を行うエンドツーエンドのシェルコマンドです。
- **アクションボタン**: **`Copy Snippet`** をクリックすると（コピー後は **`Copied!`** と表示）、アクティブなタブのスニペットがクリップボードにコピーされます。

---

## 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [レポートテンプレート一覧を取得する](/verifik-ja/smart-reports/list-report-templates)
