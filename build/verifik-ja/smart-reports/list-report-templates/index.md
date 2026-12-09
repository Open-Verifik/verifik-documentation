# レポートテンプレート一覧を取得する

> クライアントアカウントで利用可能な Smart Report テンプレート（カスタムテンプレートおよび組み込みのシステムスターターを含む）を一覧取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/list-report-templates/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates`

Smart-Agent プロキシ（https://ai.verifik.co）も同じ /v2/... パスを公開しており、お客様自身の Authorization: Bearer  ヘッダーが必要です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | No | — | 特定の SmartBatch 設定 ObjectId にリンクされたテンプレートでフィルタします。 |
| `type` | `string` | No | — | 作成元でフィルタします: "client" または "System"。省略すると、クライアント自身のテンプレートと組み込み "System" テンプレートの両方が返されます。 |
| `country` | `string` | No | — | 国フィルタ。サーバー上で自動的に大文字へ変換されます（例: CO、MX、COLOMBIA）。 |
| `category` | `string` | No | — | ドメインカテゴリフィルタ: "citizen"、"company"、または "vehicle"。 |
| `tier` | `string` | No | — | テンプレートティアフィルタ: "essential" または "comprehensive"。 |
| `isActive` | `boolean` | No | — | 有効状態（true または false）でフィルタします。 |
| `search` | `string` | No | — | name と systemKey に対する大文字・小文字を区別しない正規表現検索。type を指定せずに search を送信すると、自社テンプレートと "System" テンプレートの両方に一致します。 |
| `page` | `integer` | No | — | ページ番号（1 始まり）。このモジュールでページネーションを有効にするには、page と limit の両方を同時に指定する必要があります。 |
| `limit` | `integer` | No | — | ページサイズ。結果をページネーションするには page とともに指定する必要があります。 Example: `20`. |
| `sort` | `string` | No | — | ソート指定。デフォルトは type: 1, createdAt: -1（テンプレート種別順、新しい順）です。 |

### Example Query

```json
{
  "category": "citizen",
  "isActive": "true",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "67c1f94b2d8a1c0012a4b301",
      "name": "Driver Background Report",
      "description": "Standard onboarding report for Colombia driver checks",
      "client": {
        "_id": "507f1f77bcf86cd799439013",
        "name": "Acme Mobility"
      },
      "batchConfiguration": {
        "_id": "67c1f8102d8a1c0012a4b210",
        "name": "Colombia Driver Onboarding"
      },
      "country": "CO",
      "category": "citizen",
      "isActive": true,
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "identityColor": "#000000",
      "pageBackgroundColor": "#ffffff",
      "reportTheme": "light_cards",
      "thumbnail": {
        "image": "data:image/png;base64,iVBORw0KGgo..."
      },
      "createdAt": "2026-09-10T03:32:00.000Z",
      "updatedAt": "2026-09-10T03:35:12.000Z"
    }
  ]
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
  "message": "\"category\" must be one of [citizen, company, vehicle]",
  "code": "MissingParameter"
}
```

認証済みクライアントが利用できる Smart Report テンプレートを一覧取得します。デフォルトでは、クライアント所有のカスタムテンプレートと Verifik 組み込みの `"System"` テンプレートの両方を返すため、再利用可能なテンプレート ID（`_id`）の検索、レイアウトやテーマ設定の確認、`SmartBatch` 実行やサンプルレンダリング前のテンプレート選択を行えます。

ヘッドレス検証パイプラインや AI エージェントのワークフローでは、まずこのエンドポイントを呼び出して `batchConfiguration` に紐付いた既存テンプレートを見つけたり、組み込み `"System"` テンプレートを `country`・`category`・`tier` でフィルタリングしたり、クローンや更新の前にカスタムテンプレートが有効かどうかを確認したりします。テンプレートの一覧取得では PDF のレンダリングやクレジットの消費は行われません。

### 注記

- 結果をページネーションするには、`page` と `limit` の両方を一緒に指定する必要があります。片方のみを送信してもページネーションは有効になりません。
- 一覧で返される組み込みの `"System"` テンプレートは読み取り専用です。これらを変更または削除しようとすると `403`（`system_template_readonly`）が返されます。スターターをカスタマイズするには、そのレイアウトを [レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template) に渡してください。
- `reportTheme` ごとに整理されたクリーンなスターターブループリントを取得したい場合は、[テーマスターター一覧を取得する](/verifik-ja/smart-reports/list-theme-starters) を使用してください。

### 関連項目

- [SmartReports 概要](/verifik-ja/smart-reports)
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [レポートテンプレートを作成する](/verifik-ja/smart-reports/create-a-report-template)
- [レポートテンプレートを取得する](/verifik-ja/smart-reports/retrieve-a-report-template)
- [テーマスターター一覧を取得する](/verifik-ja/smart-reports/list-theme-starters)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates
```

- Query params: `batchConfiguration`, `type`, `country`, `category`, `tier`, `isActive`, `search`, `page`, `limit`, `sort`
