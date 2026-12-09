# サンプルデータをイントロスペクトする

> サンプルの検証 JSON を検査し、フィールドパス、データ形状、および推奨される ReportSection 設定を検出します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/introspect-sample-data/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/introspect`

Smart-Agent プロキシ（https://ai.verifik.co）も同じ /v2/... パスを公開しており、お客様自身の Authorization: Bearer  ヘッダーが必要です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sampleData` | `object` | Yes | — | 任意の batchName（string）、rowIndex（number）、inputData（object）、および results（object）を含むサンプル検証ペイロード。 |

### Example Request Body

```json
{
  "sampleData": {
    "batchName": "Driver Onboarding",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      },
      "fines": [
        {
          "code": "C02",
          "amount": 580000,
          "status": "pending"
        }
      ]
    }
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "nodes": [
      {
        "path": "results.identity",
        "shape": "object",
        "sectionType": "keyValueGrid",
        "alternatives": [
          "card",
          "table"
        ],
        "columns": [
          {
            "key": "fullName",
            "label": "Full Name"
          },
          {
            "key": "status",
            "label": "Status"
          }
        ],
        "suggestion": {
          "type": "keyValueGrid",
          "dataPath": "results.identity"
        }
      },
      {
        "path": "results.fines",
        "shape": "array",
        "sectionType": "dataTable",
        "alternatives": [
          "repeater",
          "table"
        ],
        "columns": [
          {
            "key": "code",
            "label": "Code"
          },
          {
            "key": "amount",
            "label": "Amount"
          },
          {
            "key": "status",
            "label": "Status"
          }
        ],
        "suggestion": {
          "type": "dataTable",
          "dataPath": "results.fines"
        }
      }
    ],
    "batch": [
      {
        "path": "inputData",
        "shape": "object",
        "sectionType": "keyValueGrid"
      }
    ],
    "count": 2,
    "truncated": false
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

#### 409

```json
{
  "message": "\"sampleData\" is required",
  "code": "MissingParameter"
}
```

`sampleData` の検証ペイロードを検査し、フィールドパス、値の形状、推奨される `sectionType` の選択肢、代替セクション種別、推奨テーブル列、およびバインディング提案を含む構造化マップを取得します。

ヘッドレスでのレポート作成や AI エージェントのパイプラインでは、[シミュレートレスポンスを取得する](/verifik-ja/smart-reports/retrieve-simulated-response) からペイロードを取得した直後、または `SmartBatch` の行データを取得した直後にこのエンドポイントを呼び出します。`dataPath` 文字列を推測したり脆い JSON 走査ロジックを書いたりする代わりに、UI やエージェントはイントロスペクトされた `nodes` と `batch` メタデータを使用して有効な `sections` を直接構築したり、[テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout) の `prompt` コンテキストを補強したりできます。ウォーカーは深さ `5` まで、最大 `600` ノードを検査します。

### 注記

- 走査は深さ `5` で停止し、上限は `600` ノードです。非常に大きなペイロードで上限に達した場合、`truncated` が `true` になります。
- このエンドポイントは読み取り専用かつステートレスであり、テンプレートの保存や検証クレジットの消費は行いません。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [シミュレートレスポンスを取得する](/verifik-ja/smart-reports/retrieve-simulated-response)
- [テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)
- [レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/introspect
```

- Body params: `sampleData`
