# Smart Batch を更新する

> 行統計の自動再計算を伴い、Smart Batch の名前、ステータス、executor、または行データを更新します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/update-a-smart-batch/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-batches/{id}`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/{id}）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 更新する SmartBatch の ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 更新後のバッチ表示名。最大 150 文字。 Example: `Colombia Onboarding — Updated`. |
| `status` | `string` | No | — | 許可値: "draft"、"pending"、"processing"、"completed"、"failed"、または "cancelled"。"paused" には POST /v2/smart-batches/{id}/pause を使用してください。 |
| `executor` | `string` | No | — | 許可値: "queue"、"featureRunner"、または "browser"。現在のバッチステータスが "draft"、"pending"、または "cancelled" の場合にのみ有効になります。 |
| `rows` | `object[]` | No | — | 置き換え用の行リスト。ラップ形式には rowIndex と inputData が必須で、任意で status、results、errors、processedAt を受け付けます。フラットな行は自動的に正規化されます。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Onboarding — Updated",
  "executor": "queue",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      },
      "status": "pending"
    }
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Onboarding — Updated",
    "status": "draft",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:06:00.000Z"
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

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

認証済みクライアントが所有する既存の `SmartBatch` のフィールドを更新します。`name`、`status`、`executor` の更新、または `rows` の置き換えが可能です。`rows` が指定された場合、サーバーは `totalRows`、`completedRows`、`failedRows`、`partialRows` を再計算し、外部の行スナップショットを同期します。

バッチを `"paused"` に遷移させるには専用の[Smart Batch を一時停止する](/verifik-ja/smart-reports/pause-a-smart-batch)エンドポイントを使用してください。`executor` の変更は、バッチが現在 `"draft"`、`"pending"`、または `"cancelled"` ステータスの場合にのみ有効になります。

### 補足

- `"paused"` は `PUT /v2/smart-batches/{id}` では受け付けられません。代わりに[Smart Batch を一時停止する](/verifik-ja/smart-reports/pause-a-smart-batch)を呼び出してください。
- `executor` の更新は、バッチが現在 `"draft"`、`"pending"`、または `"cancelled"` ステータスでない限り無視されます。
- 既存の行を置き換えることなく既存バッチに新しい行を追加するには、[Smart Batch に行を追加する](/verifik-ja/smart-reports/append-smart-batch-rows)を使用してください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch に行を追加する](/verifik-ja/smart-reports/append-smart-batch-rows)
- [Smart Batch を一時停止する](/verifik-ja/smart-reports/pause-a-smart-batch)

プレーンテキスト Markdown リファレンス

### Endpoint

```
PUT https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
- Body params: `name`, `status`, `executor`, `rows`
