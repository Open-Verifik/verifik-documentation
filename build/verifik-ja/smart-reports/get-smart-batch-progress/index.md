# Smart Batch の進捗を取得する

> Smart Batch の軽量な行カウンター、実行モード、および FeatureRunner の実行・クレジット消費メトリクスをポーリングします。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/get-smart-batch-progress/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/progress`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/{id}/progress）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ポーリング対象の SmartBatch ObjectId。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK (FeatureRunner あり)

```json
{
  "data": {
    "batchId": "6801a2b3c4d5e6f7a8b9c0d3",
    "status": "processing",
    "serverSide": true,
    "totalRows": 25,
    "completedRows": 12,
    "failedRows": 1,
    "partialRows": 2,
    "pendingRows": 10,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "creditsSpent": 1.6,
    "run": {
      "id": "6801a2b3c4d5e6f7a8b9c0e1",
      "status": "processing",
      "mergeStrategy": "sequential",
      "totalItems": 25,
      "completedItems": 12,
      "failedItems": 1,
      "partialItems": 2,
      "startedAt": "2026-11-24T20:10:00.500Z",
      "completedAt": null
    },
    "spend": {
      "credits": 1.6,
      "calls": 28,
      "billableCalls": 24
    }
  }
}
```

#### 200 OK (run なし)

```json
{
  "data": {
    "batchId": "6801a2b3c4d5e6f7a8b9c0d3",
    "status": "completed",
    "serverSide": true,
    "totalRows": 10,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "pendingRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "completedAt": "2026-11-24T20:12:30.000Z",
    "creditsSpent": 0.4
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
  "message": "batch_not_found",
  "code": "NotFound"
}
```

`rows` 配列全体を転送することなく、`SmartBatch` の軽量な進捗サマリーを取得します。レスポンスには行カウンター（`totalRows`、`completedRows`、`failedRows`、`partialRows`、`pendingRows`）、実行タイムスタンプ、`creditsSpent`、および（`FeatureRunner` 実行に支えられている場合は）ネストされた `run` と台帳の `spend` 詳細が含まれます。

サーバー側の `FeatureRunner` 実行では、`batchConfiguration.notification.webhookUrl` が設定されている場合、完了時に `smart_batch_batch_completed` Webhook イベント（`runId` と `creditsSpent` を含む）も送信されます。このエンドポイントをポーリングしてもクレジットは消費されません。

### 補足

- バッチに関連する `FeatureRunner` 実行がある場合に `run` と `spend` が含まれます（参照先の実行レコードが返されない場合、`run` は `null` になります）。
- サーバー側の `FeatureRunner` 実行では、`batchConfiguration.notification.webhookUrl` が設定されている場合、終了時に `smart_batch_batch_completed` Webhook イベント（`runId` と `creditsSpent` 付き）を送信します。[Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)を参照してください。
- バッチが終了ステータスに達したら、[Smart Batch を取得する](/verifik-ja/smart-reports/retrieve-a-smart-batch)を使用して行レベルの `results` と `errors` を確認してください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch を取得する](/verifik-ja/smart-reports/retrieve-a-smart-batch)
- [Smart Batch を一時停止する](/verifik-ja/smart-reports/pause-a-smart-batch)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/progress
```

- Path params: `id`
