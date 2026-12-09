# ファイルから Smart Batch を作成する

> CSV、XLSX、または JSONL 入力ファイルを解析・検証し、コスト見積もりと任意の自動開始を備えた Smart Batch を作成します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/create-smart-batch-from-file/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/from-file`

このエンドポイントは、クライアント単位の Authorization: Bearer  を使用することで Smart-Agent プロキシ（https://ai.verifik.co/v2/smart-batches/from-file）経由でもアクセスできます。共有 x402 実行は 403 Forbidden でブロックされます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | 認証済みクライアントが所有する BatchConfiguration の ObjectId。 Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | バッチの表示名。最大 150 文字。 Example: `November CSV Import`. |
| `content` | `string` | Yes | — | 生の CSV/JSONL テキスト、または Base64 データ URL（data:<mime>;base64,<payload>）。 Example: `Document Type,Document Number
CC,1032386359
CC,1007463534
`. |
| `format` | `string` | No | — | 入力形式: "csv"、"xlsx"、または "jsonl"。既定値は batchConfiguration.inputFormat または "csv"。 |
| `autoStart` | `boolean` | No | — | 取り込み後に作成されたバッチを即座に開始する場合は true を指定します。 Example: `false`. |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "November CSV Import",
  "format": "csv",
  "content": "Document Type,Document Number\nCC,1032386359\nCC,1007463534\n",
  "autoStart": false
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
      "name": "November CSV Import",
      "status": "pending",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0,
      "rows": [
        {
          "rowIndex": 0,
          "inputData": {
            "Document Type": "CC",
            "documentType": "CC",
            "Document Number": "1032386359",
            "documentNumber": "1032386359"
          },
          "status": "pending",
          "results": {},
          "errors": []
        },
        {
          "rowIndex": 1,
          "inputData": {
            "Document Type": "CC",
            "documentType": "CC",
            "Document Number": "1007463534",
            "documentNumber": "1007463534"
          },
          "status": "pending",
          "results": {},
          "errors": []
        }
      ],
      "totalRows": 2,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:05:00.000Z",
      "updatedAt": "2026-11-24T20:05:00.000Z"
    },
    "columns": [
      "Document Type",
      "documentType",
      "Document Number",
      "documentNumber"
    ],
    "accepted": 2,
    "rejected": 0,
    "rejectedRows": [],
    "estimate": {
      "itemCount": 2,
      "creditsPerItem": 0.04,
      "totalCredits": 0.08,
      "breakdown": [
        {
          "sequence": 1,
          "featureCode": "co-cedula",
          "price": 0.04,
          "total": 0.08
        }
      ]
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

#### 404

```json
{
  "message": "batch_configuration_not_found",
  "code": "NotFound"
}
```

#### 409 (取り込み / 設定)

```json
{
  "message": "batch_file_is_empty",
  "code": "Conflict"
}
```

CSV、XLSX、または JSONL ペイロードを新しい `SmartBatch` に取り込みます。サーバーは生テキストまたは Base64 データ URL をデコードし、`MAX_ROWS`（既定は `20000`）を適用し、`BatchConfiguration` のステップ依存関係に対して列ヘッダーおよびキャメルケースエイリアスを解決した上で、クレジットコスト見積もりを算出します。

受理された行は `pending` ステータスでバッチに保存され、不正な行は `rejectedRows` で返されます。アカウントのエンドポイント権限を検証してすぐに処理を開始するには `autoStart: true` を渡してください。それ以外の場合はチェックは実行されず、クレジットも消費されません。

### 補足

- ファイル解析では `MAX_ROWS`（既定 `20000`）が適用され、`Document Number` のような列が `documentNumber` に解決されるようキャメルケースのヘッダーエイリアスが自動生成されます。
- `.xlsx` ワークブックの場合は、`format: "xlsx"` とともに Base64 データ URL（`data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,<payload>`）を渡してください。
- `409 Conflict` エラーには、`batch_file_has_no_sheets`、`batch_file_is_empty`、`batch_file_has_no_rows`、`batch_file_has_no_usable_rows`、`batch_jsonl_parse_failed_on_line_`、`batch_configuration_has_no_steps`、および `endpoints_not_in_account` が含まれます。
- 無効な行バリデーション（有効行が `0` 件）、未対応の形式エラー、および `MAX_ROWS` 上限エラーは HTTP `500` を返します。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch を作成する](/verifik-ja/smart-reports/create-a-smart-batch)
- [Smart Batch を開始する](/verifik-ja/smart-reports/start-a-smart-batch)

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/from-file
```

- Body params: `batchConfiguration`, `name`, `content`, `format`, `autoStart`
