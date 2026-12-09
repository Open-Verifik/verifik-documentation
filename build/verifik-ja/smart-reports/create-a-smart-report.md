# Smart Report を作成する

> PDF 生成やメール配信の前に、既存のテンプレートと SmartBatch に紐付いたドラフト状態の SmartReport を作成します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/create-a-smart-report/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-reports`

このエンドポイントは、お客様自身のクライアント別 Authorization: Bearer  を使用して Smart-Agent プロキシ経由の https://ai.verifik.co/v2/smart-reports からも利用できます。共有 x402 による実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `template` | `string` | Yes | — | このレポートをレンダリングする際に使用するテンプレートの ObjectId。 Example: `6801a2b3c4d5e6f7a8b9c0d2`. |
| `smartBatch` | `string` | Yes | — | 検証行の結果を提供する SmartBatch の ObjectId。 Example: `6801a2b3c4d5e6f7a8b9c0d3`. |
| `name` | `string` | No | — | レポートの表示名。最大 150 文字。 Example: `Applicant 42 Draft Report`. |
| `externalRefId` | `string` | No | — | 呼び出し元の相関識別子。最大 200 文字。 Example: `applicant-42`. |
| `webhookUrl` | `string` | No | — | レポート単位の http または https Webhook 上書き URL。最大 2048 文字。 Example: `https://webhooks.example.com/verifik`. |
| `rowIndex` | `integer` | No | — | リンクされた SmartBatch からの 0 始まりの行インデックス（>= 0）。 |
| `createdByChannel` | `string` | No | — | 発生元チャネル: "portal"、"api"、"mcp"、"x402"、または "webhook"。デフォルトは "portal"。 |

### Example Request Body

```json
{
  "template": "6801a2b3c4d5e6f7a8b9c0d2",
  "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
  "name": "Applicant 42 Draft Report",
  "externalRefId": "applicant-42",
  "webhookUrl": "https://webhooks.example.com/verifik",
  "rowIndex": 0,
  "createdByChannel": "api"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Applicant 42 Draft Report",
    "status": "draft",
    "externalRefId": "applicant-42",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"template\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

既存の `template` と `smartBatch` に紐付いたドラフトの `SmartReport` レコード（`status: "draft"`）を作成します。完了済みまたは進行中の `SmartBatch` がすでにあり、レポート作成、PDF 生成、HTML 取得、メール配信を別々のステップとして管理したい場合にこのエンドポイントを使用します。

ドラフトレコードの作成は `{ data }` に新しい `SmartReport` を含めて HTTP **`200 OK`** を返します。これ自体では検証ステップの実行や PDF のレンダリングは行われません。続けて [Smart Report PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf) または [Smart Report をメールで送信する](/verifik-ja/smart-reports/send-smart-report-email) を実行してください。1 回のリクエストで検証ステップを実行してレポートを生成したい場合は、[Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report) を使用してください。

#### ステップバイステップのワークフローとヘッドレス実行の比較

- ワークフロー側ですでに `SmartBatch` を実行済み（例: SmartBatch UI やキュー API 経由）であり、最初にドラフト `SmartReport`（`status: "draft"`）を作成してから、[Smart Report HTML を取得する](/verifik-ja/smart-reports/retrieve-smart-report-html) で HTML をプレビューし、[Smart Report PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf) で PDF をレンダリングし、[Smart Report をメールで送信する](/verifik-ja/smart-reports/send-smart-report-email) で配信したい場合に `POST /v2/smart-reports` を使用します。
- このルートでは `createdByChannel` のデフォルトが `"portal"` になっているため、チャネル帰属を追跡する API 統合では `createdByChannel: "api"` を指定してください。

### Webhook と MCP 統合

- **Webhook**: ドラフトの `SmartReport` に `webhookUrl` と `externalRefId` を保存しておくと、後続の生成呼び出し（`smart_batch_report_generated`、`smart_batch_report_generation_failed`）およびメール配信呼び出し（`smart_batch_report_sent`、`smart_batch_report_delivery_failed`）でレポート単位のコールバック先と相関識別子が引き継がれます。詳細は [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks) を参照してください。
- **MCP 統合**: AI エージェントで 1 回の呼び出しによるヘッドレスレポート実行を行う場合は `smart_report_run` を使用してください。詳細は [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents) を参照してください。

### 注記

- 作成に成功すると `status: "draft"` で HTTP `200`（`201` ではありません）が返ります。
- 後続の [Smart Report を取得する](/verifik-ja/smart-reports/retrieve-a-smart-report)、[Smart Report PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf)、[Smart Report PDF をダウンロードする](/verifik-ja/smart-reports/download-smart-report-pdf)、[Smart Report HTML を取得する](/verifik-ja/smart-reports/retrieve-smart-report-html)、および [Smart Report をメールで送信する](/verifik-ja/smart-reports/send-smart-report-email) の呼び出しのために `data._id` を保存してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Report PDF を生成する](/verifik-ja/smart-reports/generate-smart-report-pdf)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports
```

- Body params: `template`, `smartBatch`, `name`, `externalRefId`, `webhookUrl`, `rowIndex`, `createdByChannel`
