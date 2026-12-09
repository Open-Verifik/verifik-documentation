# シミュレートレスポンスを取得する

> 特定のカタログエンドポイントコードに対するサンドボックスのシミュレートペイロード、フィールドアウトライン、および空/欠損バリアントを取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/retrieve-simulated-response/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}`

Smart-Agent プロキシ（https://ai.verifik.co）も同じ /v2/... パスを公開しており、お客様自身の Authorization: Bearer  ヘッダーが必要です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `code` | `string` | Yes | — | シミュレートレスポンス一覧を取得する から取得したカタログエンドポイントコード。 |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `availability` | `string` | No | — | sample に配置するシミュレート状態: "data"、"empty"、または "missing"。デフォルトは "data" です。 |
| `listSize` | `integer` | No | — | 配列/リストフィールド用に生成する合成アイテム数。有効範囲: 2〜30。 Example: `5`. |

### Example Path Parameters

```json
{
  "code": "code_123456"
}
```

### Example Query

```json
{
  "availability": "data",
  "listSize": 5
}
```

### Sample Responses

#### 200（検出あり）

```json
{
  "data": {
    "code": "co_cedula",
    "found": true,
    "name": "Colombia National ID Verification",
    "country": "Colombia",
    "category": "citizen",
    "method": "GET",
    "url": "https://api.verifik.co/v2/co/cedula",
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "availability": "data",
    "outline": {
      "fullName": "string",
      "documentNumber": "string",
      "status": "string"
    },
    "sample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "dataSample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "emptySample": {}
  }
}
```

#### 200（未検出）

```json
{
  "data": {
    "code": "unknown_code",
    "found": false,
    "outline": {},
    "sample": {},
    "note": "No simulated response found in sandbox endpoint inventory for the requested code."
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
  "message": "\"availability\" must be one of [data, empty, missing]",
  "code": "MissingParameter"
}
```

[シミュレートレスポンス一覧を取得する](/verifik-ja/smart-reports/list-simulated-responses) で検出したカタログエンドポイント `code` に対して、シミュレートされたサンドボックスレスポンス、フィールドの `outline`、`dataSample`、および `emptySample` を取得します。返却される `sample` の状態は、レコードあり（`"data"`）、一致なし（`"empty"`）、データ欠損（`"missing"`）の間で切り替えられ、`listSize` によって配列の行数を制御できます。

ヘッドレスでのテンプレート設計や自動 QA ワークフローでは、本番の `SmartBatch` パイプライン向けにテンプレートを保存・出荷する前に、空のテーブル、任意フィールドの欠損、複数ページの配列（`listSize` は `2`〜`30`）といったエッジケースがテンプレート上でどのようにレンダリングされるかをこのエンドポイントで検証できます。

### 注記

- `{code}` がサンドボックスインベントリに存在しない場合、このエンドポイントは `found: false`、空の `outline` と `sample` オブジェクト、および説明の `note` を含めて HTTP `200` を返します。
- `listSize` は `2` から `30` までの整数を受け付け、[テンプレートサンプルをダウンロードする](/verifik-ja/smart-reports/download-template-sample) を介した複数ページ PDF のページ送りテストに便利です。
- このエンドポイントはライブ検証を実行せず、クレジットも消費しません。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [シミュレートレスポンス一覧を取得する](/verifik-ja/smart-reports/list-simulated-responses)
- [サンプルデータをイントロスペクトする](/verifik-ja/smart-reports/introspect-sample-data)
- [テンプレートレイアウトを生成する](/verifik-ja/smart-reports/generate-template-layout)
- [テンプレート HTML をプレビューする](/verifik-ja/smart-reports/preview-template-html)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}
```

- Path params: `code`
- Query params: `availability`, `listSize`
