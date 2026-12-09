# バッチ設定一覧

> クライアントアカウントに保存されているバッチ設定を、任意の検索とページネーション付きで一覧表示します
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/list-batch-configurations/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations`

クライアント単位の Authorization: Bearer  ヘッダーを使用することで、Smart-Agent プロキシ（https://ai.verifik.co/v2/batch-configurations）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `search` | `string` | No | — | 保存済み設定に適用される大文字・小文字を区別しない名前フィルター。 Example: `Colombia`. |
| `text` | `string` | No | — | search のエイリアス。 |
| `page` | `integer` | No | — | ページ番号（1 始まり）。指定すると、レスポンスにページネーションメタデータ（total、limit、page、pages）が含まれます。 |
| `limit` | `integer` | No | — | 1 ページあたりに返す設定の最大件数。 Example: `20`. |
| `perPage` | `integer` | No | — | limit のエイリアス。 |

### Example Query

```json
{
  "search": "Colombia",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200 (ページネーションあり)

```json
{
  "data": [
    {
      "_id": "67d1b4a0e4f5a60718293b12",
      "name": "Colombia Citizen Essential",
      "description": "Core Colombian identity and registry verification for citizens.",
      "country": "CO",
      "executor": "browser",
      "inputFormat": "csv",
      "outputFormat": "csv",
      "mergeStrategy": "sequential",
      "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
      "isActive": true,
      "steps": [
        {
          "_id": "67d1b4a0e4f5a60718293b13",
          "appFeature": {
            "_id": "65f0a1b2c3d4e5f607182901",
            "name": "Colombian Cédula Validation",
            "code": "co-cedula",
            "url": "/v2/co/cedula",
            "method": "GET",
            "price": 0.05,
            "smartCheckPrice": 0.05,
            "country": "Colombia"
          },
          "sequence": 1,
          "enabled": true,
          "parameterDefaults": {},
          "queryMode": "byDocument",
          "inputFieldMapping": {},
          "outputFieldsToKeep": [],
          "maxRetries": 3,
          "retryDelayBaseSeconds": 4,
          "timeoutSeconds": 30
        }
      ],
      "createdAt": "2026-10-15T14:20:00.000Z",
      "updatedAt": "2026-10-15T14:20:00.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 (ページネーションなし)

```json
{
  "data": [
    {
      "_id": "67d1b4a0e4f5a60718293b12",
      "name": "Colombia Citizen Essential",
      "description": "Core Colombian identity and registry verification for citizens.",
      "country": "CO",
      "executor": "browser",
      "inputFormat": "csv",
      "outputFormat": "csv",
      "mergeStrategy": "sequential",
      "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
      "isActive": true,
      "steps": [
        {
          "_id": "67d1b4a0e4f5a60718293b13",
          "appFeature": {
            "_id": "65f0a1b2c3d4e5f607182901",
            "name": "Colombian Cédula Validation",
            "code": "co-cedula",
            "url": "/v2/co/cedula",
            "method": "GET",
            "price": 0.05,
            "smartCheckPrice": 0.05,
            "country": "Colombia"
          },
          "sequence": 1,
          "enabled": true,
          "parameterDefaults": {},
          "queryMode": "byDocument",
          "inputFieldMapping": {},
          "outputFieldsToKeep": [],
          "maxRetries": 3,
          "retryDelayBaseSeconds": 4,
          "timeoutSeconds": 30
        }
      ],
      "createdAt": "2026-10-15T14:20:00.000Z",
      "updatedAt": "2026-10-15T14:20:00.000Z"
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

#### 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

認証済みクライアントアカウントが所有するバッチ設定（`BatchConfiguration`）を一覧表示します。結果は JWT 上のクライアントにスコープされ、新しい順（`createdAt` 降順）でソートされ、展開された `steps.appFeature` メタデータおよびクライアント固有の `ClientFeature` 価格情報とともに返されます。

`total`、`limit`、`page`、`pages` メタデータを含むページネーション結果が必要な場合は `page` を指定してください。一致する配列を `data` で直接受け取る場合は `page` を省略します。設定の一覧取得は照会を実行せず、クレジットも消費しません。

### 補足

- 結果は認証済みクライアント JWT に自動的にスコープされ、新しい順（`-createdAt`）でソートされます。
- 各ステップの `steps.appFeature` が展開され、設定されている場合はアカウントの `ClientFeature` 価格が付与されます。
- `perPage` は `limit` のエイリアス、`text` は `search` のエイリアスです。
- ページネーションメタデータ（`total`、`limit`、`page`、`pages`）は、クエリ文字列に `page` が指定された場合にのみ含まれます。

### 関連

- [バッチ設定を作成する](/verifik-ja/smart-reports/create-a-batch-configuration)
- [バッチ設定を取得する](/verifik-ja/smart-reports/retrieve-a-batch-configuration)
- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [MCP と AI エージェント](/verifik-ja/smart-reports/mcp-and-ai-agents)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations
```

- Query params: `search`, `text`, `page`, `limit`, `perPage`
