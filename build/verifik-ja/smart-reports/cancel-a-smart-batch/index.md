# Smart Batch をキャンセルする

> 終了状態でない Smart Batch と実行中のジョブをキャンセルし、completedAt を設定してステータスを cancelled にします。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/cancel-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/cancel`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/{id}/cancel）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | キャンセルする SmartBatch の ObjectId。 |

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
    "status": "cancelled",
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
    "completedAt": "2026-11-24T20:25:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:25:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_already_terminal",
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

`SmartBatch`（および関連付けられたすべての `FeatureRunner` 実行）をキャンセルします。バッチは `status: "cancelled"` に遷移し、`completedAt` が設定されます。

すでに終了ステータス（`"completed"`、`"failed"`、または `"cancelled"`）にあるバッチはキャンセルできず、`400 BadRequest`（`batch_already_terminal`）を返します。

### 補足

- キャンセルされたバッチはそれまでに収集されたすべての行結果を保持しており、後から[Smart Batch を開始する](/verifik-ja/smart-reports/start-a-smart-batch)経由で再開始できます。
- 処理をいったん停止し、再開始せずに後から続行したい場合は、[Smart Batch を一時停止する](/verifik-ja/smart-reports/pause-a-smart-batch)を使用してください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch を一時停止する](/verifik-ja/smart-reports/pause-a-smart-batch)
- [Smart Batch を開始する](/verifik-ja/smart-reports/start-a-smart-batch)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/cancel
```

- Path params: `id`
