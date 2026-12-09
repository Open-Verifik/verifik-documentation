# Smart Batch 行のステップを再試行する

> 他ステップの結果を保持したまま、単一の Smart Batch 行上の特定ステップ順序のみを再実行します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/retry-batch-row-steps/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-steps`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/{id}/retry-steps）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch の ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndex` | `integer` | Yes | — | 部分的に再試行する行の 0 始まりインデックス（>= 0）。 Example: `2`. |
| `sequences` | `integer[]` | Yes | — | 該当行上でクリアして再実行するステップ順序番号（>= 0、最小 1 件、最大 200 件）。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndex": 2,
  "sequences": [
    2,
    3
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "client": "507f1f77bcf86cd799439013",
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "featureRunner",
      "source": "smart_batch",
      "headlessRun": true,
      "creditsSpent": 0.4,
      "totalRows": 10,
      "completedRows": 9,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:22:00.000Z"
    },
    "retried": 2
  }
}
```

#### 400

```json
{
  "message": "retry_steps_invalid",
  "code": "BadRequest"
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

#### 404 (バッチ)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

`SmartBatch` の単一行（`rowIndex`）上で指定された `sequences` のみをクリアして再キュー登録し、それ以外のすべてのステップの保存済み出力および他のすべての行はそのまま保持します。`rowIndex` と `sequences` はどちらも必須です。

バッチ、対象行、配下の `FeatureRunner` 実行、または実行アイテムが現在処理中の場合、サーバーは `409 Conflict`（`batch_is_processing`、`row_is_processing`、`run_is_processing`、`item_is_processing`）でリクエストを拒否します。

### 補足

- 保存済みの `results` と `errors` は `rowIndex` 上で指定された `sequences` のみがクリアされ、他のすべてのステップ順序の結果はそのまま保持されます。
- 発生しうる `409 Conflict` の理由は `batch_is_processing`、`row_is_processing`、`run_is_processing`、および `item_is_processing` です。
- 無効または空のステップ順序参照を渡すと `400 BadRequest`（`retry_steps_invalid`）が返されます。
- バッチ全体の失敗行や一部成功行を丸ごと再試行するには、[失敗した Smart Batch 行を再試行する](/verifik-ja/smart-reports/retry-failed-batch-rows)を使用してください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [失敗した Smart Batch 行を再試行する](/verifik-ja/smart-reports/retry-failed-batch-rows)
- [Smart Batch の進捗を取得する](/verifik-ja/smart-reports/get-smart-batch-progress)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-steps
```

- Path params: `id`
- Body params: `rowIndex`, `sequences`
