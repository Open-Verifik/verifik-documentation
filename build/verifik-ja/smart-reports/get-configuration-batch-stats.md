# 設定ごとのバッチ統計を取得する

> バッチ設定に関する集計バッチ数、行完了合計、およびステータス内訳を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/get-configuration-batch-stats/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/stats/{configId}`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/stats/{configId}）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `configId` | `string` | Yes | — | バッチ統計を集計する BatchConfiguration の ObjectId。 |

### Example Path Parameters

```json
{
  "configId": "configId_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "totalBatches": 4,
    "totalRows": 120,
    "completedRows": 95,
    "failedRows": 5,
    "partialRows": 4,
    "pendingRows": 16,
    "statusBreakdown": {
      "draft": 0,
      "pending": 1,
      "processing": 1,
      "completed": 2,
      "failed": 0,
      "cancelled": 0
    }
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

#### 409

```json
{
  "message": "\"configId\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

認証済みクライアントアカウント上で、特定の `BatchConfiguration` に属するすべての `SmartBatch` レコード全体の集計実行統計を取得します。レスポンスでは、バッチ数、行完了合計、および `"draft"`、`"pending"`、`"processing"`、`"completed"`、`"failed"`、`"cancelled"` ごとのステータス内訳が返されます。

設定の統計情報を読み取ってもチェックは実行されず、クレジットも消費されません。

### 補足

- 統計情報は認証済みクライアント（JWT 上の `clientId`）にスコープされます。
- `pendingRows` は `totalRows - completedRows - failedRows - partialRows` として計算されます。
- この設定に属する個別のバッチを確認するには、[Smart Batch 一覧](/verifik-ja/smart-reports/list-smart-batches)に `batchConfiguration` を指定してください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch 一覧](/verifik-ja/smart-reports/list-smart-batches)
- [Smart Batch の進捗を取得する](/verifik-ja/smart-reports/get-smart-batch-progress)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/stats/{configId}
```

- Path params: `configId`
