# Smart Batch を一時停止する

> 完了済み行の結果を破棄することなく、実行中またはキュー登録済みの Smart Batch を一時停止します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/pause-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/pause`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/{id}/pause）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 一時停止する SmartBatch の ObjectId。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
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
    "name": "Colombia Onboarding — November",
    "status": "paused",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.4,
    "rows": [],
    "totalRows": 25,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:14:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_pausable",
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

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

すでに完了した行に書き込まれた結果を失うことなく、アクティブな `SmartBatch`（および関連付けられたすべての `FeatureRunner` 実行）を一時停止します。ワーカーはバッチが再開されるまで残りの行の取得を停止します。

キュー実行およびブラウザ実行のバッチは、`"processing"` または `"pending"` ステータスである必要があります（それ以外は `400 batch_not_pausable`）。`FeatureRunner` 実行に基づくバッチは、その実行が `"queued"` または `"processing"` ステータスである必要があります（それ以外は `400 run_not_pausable`）。一時停止してもクレジットは消費されません。

### 補足

- プログラムからバッチを一時停止するには、（`"paused"` を受け付けない）`PUT /v2/smart-batches/{id}` ではなく、常にこのエンドポイントを使用してください。
- `FeatureRunner` ベースのバッチでは、その実行が `"queued"` または `"processing"` ステータスでない場合に `400 BadRequest` とともに `run_not_pausable` が返されます。
- 後から実行を続ける場合は[Smart Batch を再開する](/verifik-ja/smart-reports/resume-a-smart-batch)を、完全に終了させる場合は[Smart Batch をキャンセルする](/verifik-ja/smart-reports/cancel-a-smart-batch)を使用してください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch を再開する](/verifik-ja/smart-reports/resume-a-smart-batch)
- [Smart Batch をキャンセルする](/verifik-ja/smart-reports/cancel-a-smart-batch)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/pause
```

- Path params: `id`
