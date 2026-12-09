# Smart Batch 一覧

> 認証済みクライアントの Smart Batch を、フィルタリング、検索、ソート、任意のページネーション付きで一覧表示します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/list-smart-batches/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | No | — | BatchConfiguration の ObjectId でバッチを絞り込みます。 |
| `status` | `string` | No | — | バッチステータスで絞り込みます: "draft"、"pending"、"processing"、"paused"、"completed"、"failed"、または "cancelled"。 |
| `page` | `number` | No | — | ページ番号（>= 1）。ページネーションを有効にし、レスポンスに total、limit、page、pages を追加します。 |
| `limit` | `number` | No | — | 1 レスポンスあたりの最大件数（1〜200）。 |
| `perPage` | `number` | No | — | page 指定時のページサイズ（1〜200）。既定値は 20。 |
| `includeRows` | `boolean` | No | — | 返される各バッチに rows を含める場合は true を指定します。省略または false の場合、rows は除外されます。 |
| `search` | `string` | No | — | バッチ name に対する大文字・小文字を区別しない正規表現検索。 Example: `Colombia`. |
| `sort` | `string` | No | — | ソート対象フィールドおよび方向。既定値は "-createdAt"。 |
| `sortBy` | `string` | No | — | sortOrder と組み合わせて使うソート対象フィールド名。 |
| `sortOrder` | `string` | No | — | sortBy のソート方向: "asc" または "desc"。 |

### Example Query

```json
{
  "status": "processing",
  "page": 1,
  "perPage": 20,
  "search": "Colombia",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK (ページネーションあり)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 OK (ページネーションなし)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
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
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, paused, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

認証済みクライアントアカウントに属する `SmartBatch` レコードを一覧表示します。結果は既定で新しい順（`-createdAt`）となり、明示的に `includeRows=true` を渡さない限り `rows` 配列は除外されるため、一覧レスポンスを軽量に保てます。

`total`、`limit`、`page`、`pages` メタデータを含むページネーション出力を有効にするには `page` を送信してください。ページネーションフィールドなしで一致するバッチ配列を `{ data }` として受け取る場合は `page` を省略します。バッチの一覧取得はチェックを実行せず、クレジットも消費しません。

### 補足

- 結果は認証済みクライアント（JWT 上の `clientId`）にスコープされます。
- `includeRows` を省略するか `false` のままにすることで一覧レスポンスを小さく保てます。1 つのバッチの完全な `rows` を取得するには[Smart Batch を取得する](/verifik-ja/smart-reports/retrieve-a-smart-batch)を使用してください。
- 無効なクエリ値や不明なクエリキーは Joi バリデーションにより `409 MissingParameter` で失敗します。
- `page` が指定された場合（`>= 1`）、`perPage` の既定値は `20` となり、`1`〜`200` をサポートします。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch を作成する](/verifik-ja/smart-reports/create-a-smart-batch)
- [Smart Batch を取得する](/verifik-ja/smart-reports/retrieve-a-smart-batch)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches
```

- Query params: `batchConfiguration`, `status`, `page`, `limit`, `perPage`, `includeRows`, `search`, `sort`, `sortBy`, `sortOrder`
