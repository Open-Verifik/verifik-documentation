# Smart Batch に行を追加する

> 既存の Smart Batch に、サーバー側で連番の rowIndex 値を割り当てながら新しい入力行を追加します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/append-smart-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/rows/append`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/{id}/rows/append）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 行を追加する SmartBatch の ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rows` | `object[]` | Yes | — | ラップ形式（{ rowIndex?, inputData }）またはフラット形式（{ rowIndex?, ...inputFields }）の入力行からなる空でない配列（min 1）。サーバーが連番の rowIndex = maxExisting + 1 を割り当てます。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rows": [
    {
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1098765432"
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
    "name": "Colombia Onboarding — November",
    "status": "pending",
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
            "fullName": "JANE DOE"
          }
        },
        "errors": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "status": "pending",
        "results": {},
        "errors": []
      },
      {
        "rowIndex": 2,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1098765432"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 3,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:28:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_append_not_allowed_while_processing",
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

既存の行や保存済み結果を上書きすることなく、既存の `SmartBatch` に新しい入力行を追加します。ラップされた行（`{ rowIndex?, inputData }`）とフラットな行（`{ rowIndex?, ...inputFields }`）のどちらも受け付けられ、サーバーは `maxExisting + 1` から始まる連続した行インデックスを割り当てます。

バッチが `"processing"` の間は行の追加は禁止されています（`400 batch_append_not_allowed_while_processing`）。バッチが以前に `"completed"` または `"failed"` になっていた場合、行を追加すると `status` が `"pending"` にリセットされ、`completedAt` がクリアされるため、新しい行を実行できるようになります。

### 補足

- 行を追加してもチェックは実行されず、クレジットも消費されません。その後[Smart Batch を開始する](/verifik-ja/smart-reports/start-a-smart-batch)でバッチを開始してください。
- クライアントが指定した `rowIndex` はすべて無視され、`maxExisting + 1` から始まるサーバー割り当ての連番が優先されます。
- バッチが `"completed"` または `"failed"` だった場合、その `status` は `"pending"` にリセットされ、`completedAt` はクリアされます。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch を開始する](/verifik-ja/smart-reports/start-a-smart-batch)
- [Smart Batch を更新する](/verifik-ja/smart-reports/update-a-smart-batch)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/rows/append
```

- Path params: `id`
- Body params: `rows`
