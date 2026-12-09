# Smart Batch を取得する

> 保存された行結果をマージし不完全な行を修復しながら、ID で Smart Batch を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/retrieve-a-smart-batch/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/{id}）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch の ObjectId。 |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `select` | `string` | No | — | フィールド射影式（例: 行ペイロードを除外する "-rows"）。 |
| `columns` | `string` | No | — | 返されるドキュメントに含めるフィールドのサブセット。 |
| `populates[]` | `string[]` | No | — | 展開する関連ドキュメント: "batchConfiguration" および／または "client"。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "batchConfiguration",
    "client"
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d4",
      "name": "Colombia Identity Check"
    },
    "client": {
      "_id": "507f1f77bcf86cd799439013"
    },
    "name": "Colombia Onboarding — November",
    "status": "completed",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.04,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "completed",
        "results": {
          "1": {
            "fullName": "JANE DOE",
            "documentNumber": "1032386359"
          }
        },
        "errors": [],
        "creditsSpent": 0.04,
        "attemptCount": 1,
        "processedAt": "2026-11-24T20:01:00.000Z"
      }
    ],
    "totalRows": 1,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:00:00.000Z",
    "completedAt": "2026-11-24T20:01:00.000Z",
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:01:00.000Z"
  }
}
```

#### 200 OK (見つからない場合)

```json
{
  "data": null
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

認証済みクライアント向けに ID で単一の `SmartBatch` ドキュメントを取得します。ペイロードを返す前に、サーバーは外部に保存されたすべての `smartbatchrows` 出力を `rows[].results` にマージし、`healIncompleteRows()` を実行して、有効化された設定ステップが欠落している `completed` マーク済みの行を再オープンします。

バッチが存在しないか別のクライアントアカウントに属している場合、エンドポイントは `200` と `{ "data": null }` を返します。バッチの読み取りはチェックを実行せず、クレジットも消費しません。

### 補足

- 外部の `smartbatchrows` ステップ結果は、バッチの読み取り時に `rows[].results` へ自動的にマージされます。
- `healIncompleteRows()` は、有効化された `batchConfiguration` ステップに対して各 `completed` 行を検査し、ステップ出力またはエラーが欠落している行を `pending` へ再オープンします。
- 頻繁なステータスポーリングを行う場合は、完全な行ペイロードを繰り返し取得するのを避けるため、[Smart Batch の進捗を取得する](/verifik-ja/smart-reports/get-smart-batch-progress)を優先して使用してください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch の進捗を取得する](/verifik-ja/smart-reports/get-smart-batch-progress)
- [Smart Batch を更新する](/verifik-ja/smart-reports/update-a-smart-batch)

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
- Query params: `select`, `columns`, `populates[]`
