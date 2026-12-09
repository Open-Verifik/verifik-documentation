# Smart Batch を削除する

> クライアントアカウントが所有する Smart Batch を削除し、削除されたドキュメントを返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/delete-a-smart-batch/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-batches/{id}`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/{id}）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 削除する SmartBatch の ObjectId。 |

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
    "status": "draft",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T19:58:00.000Z"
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

認証済みクライアントが所有する `SmartBatch` を削除します。バッチが存在し、ご自身のクライアントアカウントに属している場合、サーバーはそれを削除し、削除された `SmartBatch` ドキュメントを `data` に返します。

バッチ ID が存在しないか別クライアントに属している場合、エンドポイントは `404`（`not_found`）を返します。バッチを削除しても、すでに消費されたクレジットは返金されません。

### 補足

- 履歴の行データや出力を保持したまま実行中のバッチを停止するには、削除ではなく[Smart Batch をキャンセルする](/verifik-ja/smart-reports/cancel-a-smart-batch)を使用してください。
- 別クライアントアカウントに属するバッチは `404`（`not_found`）を返します。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch 一覧](/verifik-ja/smart-reports/list-smart-batches)
- [Smart Batch をキャンセルする](/verifik-ja/smart-reports/cancel-a-smart-batch)

プレーンテキスト Markdown リファレンス

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
