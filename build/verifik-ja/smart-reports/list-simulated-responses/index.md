# シミュレートレスポンス一覧を取得する

> Smart Report テンプレート設計用にサンドボックスのシミュレートレスポンスが用意されているカタログエンドポイントを一覧取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/list-simulated-responses/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/simulated-responses`

Smart-Agent プロキシ（https://ai.verifik.co）も同じ /v2/... パスを公開しており、お客様自身の Authorization: Bearer  ヘッダーが必要です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | No | — | シミュレートされたエンドポイントを国でフィルタします。 Example: `Colombia`. |
| `q` | `string` | No | — | 名前、コード、またはメタデータでエンドポイントをフィルタする検索文字列。 Example: `cedula`. |

### Example Query

```json
{
  "country": "Colombia",
  "q": "cedula"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "source": "sandbox-endpoint-inventory",
    "total": 1,
    "endpoints": [
      {
        "code": "co_cedula",
        "name": "Colombia National ID Verification",
        "country": "Colombia",
        "category": "citizen",
        "method": "GET",
        "url": "https://api.verifik.co/v2/co/cedula",
        "inputs": [
          "documentType",
          "documentNumber"
        ],
        "hasExample": true
      }
    ]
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

テンプレート設計インベントリに事前構築済みのサンドボックス・シミュレートレスポンスが用意されている Verifik カタログエンドポイントを一覧取得します。`country` または検索クエリ（`q`）でフィルタリングして、エンドポイントの `code` 識別子と想定される `inputs` を検出できます。

ヘッドレスレポートビルダーや AI エージェントのパイプラインでは、課金対象の本番照会を実行したり本番 PII を取り扱ったりすることなくリアルなモックデータセットを選択するために、このカタログ検出エンドポイントを使用します。返却された任意の `code` を [シミュレートレスポンスを取得する](/verifik-ja/smart-reports/retrieve-simulated-response) に渡すことで、[サンプルデータをイントロスペクトする](/verifik-ja/smart-reports/introspect-sample-data)、[テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)、または [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html) 用のサンプルペイロードを取得できます。

### 注記

- シミュレートレスポンスの照会ではライブのカタログ検索は実行されず、クレジットも消費されません。
- 各項目の `code` を [シミュレートレスポンスを取得する](/verifik-ja/smart-reports/retrieve-simulated-response) で使用して、完全な `dataSample` および `emptySample` ペイロードを取得してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [シミュレートレスポンスを取得する](/verifik-ja/smart-reports/retrieve-simulated-response)
- [サンプルデータをイントロスペクトする](/verifik-ja/smart-reports/introspect-sample-data)
- [テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

- Query params: `country`, `q`
