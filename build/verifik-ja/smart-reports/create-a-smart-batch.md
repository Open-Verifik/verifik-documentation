# Smart Batch を作成する

> 既存のバッチ設定に紐づく入力行を持つ Smart Batch を作成します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/create-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | ワークフローステップを定義する BatchConfiguration の ObjectId。 Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | バッチの表示名。最大 150 文字。 Example: `Colombia Onboarding — November`. |
| `executor` | `string` | No | — | 実行モード: "queue"、"featureRunner"、または "browser"。batchConfiguration から導出される場合は "queue" または "browser" に正規化されます。 |
| `source` | `string` | No | — | 呼び出し元プロダクト識別子: "smart_batch"（既定）または "smart_fleet"。 |
| `rows` | `object[]` | Yes | — | 少なくとも 1 行を含む配列（min 1）。ラップ形式 { rowIndex?, inputData } またはフラット形式 { rowIndex?, ...inputFields } を受け付けます。作成時に status、results、errors を送信しないでください。 |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "Colombia Onboarding — November",
  "source": "smart_batch",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1007463534"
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
    "status": "draft",
    "executor": "browser",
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
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1007463534"
        },
        "status": "pending",
        "results": {},
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      }
    ],
    "totalRows": 2,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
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
  "message": "\"rows[0].status\" is not allowed",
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

既存の `BatchConfiguration` にリンクされた `SmartBatch` を作成します。表示用の `name` と、`rows` に少なくとも 1 行の入力行を指定します。バッチを作成すると入力行が `status: "draft"` で永続化され、実行が開始されるまでカタログステップの実行やクレジット消費は行われません。

`rows` の各エントリは、ラップされたオブジェクト（`{ rowIndex?, inputData }`）またはフラットなオブジェクト（`{ rowIndex?, ...inputFields }`）のいずれかを受け付け、バリデーション層が `{ rowIndex, inputData }` に正規化します。作成時には `status`、`results`、`errors` を**含めないでください**。

### 補足

- バッチ作成時に `rows` 内に `status`、`results`、`errors` を絶対に渡さないでください。新しく作成された行は常に `pending` ステータスで開始します。
- `executor` を省略した場合、`batchConfiguration.executor` から解決され、`"queue"` または `"browser"` に正規化されます。
- 作成後は、[Smart Batch のコストを見積もる](/verifik-ja/smart-reports/estimate-smart-batch-cost)を呼び出してクレジット請求額を事前確認し、[Smart Batch を開始する](/verifik-ja/smart-reports/start-a-smart-batch)で処理を開始してください。
- 依存関係バリデーションや任意の即時実行を伴う CSV、XLSX、または JSONL の一括インポートには、[ファイルから Smart Batch を作成する](/verifik-ja/smart-reports/create-smart-batch-from-file)をご利用ください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [ファイルから Smart Batch を作成する](/verifik-ja/smart-reports/create-smart-batch-from-file)
- [Smart Batch を開始する](/verifik-ja/smart-reports/start-a-smart-batch)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches
```

- Body params: `batchConfiguration`, `name`, `executor`, `source`, `rows`
